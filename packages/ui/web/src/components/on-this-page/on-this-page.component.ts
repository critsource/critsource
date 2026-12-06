import { Location } from '@angular/common';
import {
    afterNextRender,
    Component,
    contentChildren,
    DestroyRef,
    DOCUMENT,
    ElementRef,
    inject,
    ViewEncapsulation,
} from '@angular/core';
import { DisclosureComponent } from '../disclosure';
import { OnThisPageLinkComponent } from './on-this-page-link.component';

/** Counts the On this page navs, so the title of each gets an id of its own. */
let navCount = 0;

/**
 * Where a heading counts as reached: from far above the top of the document down to a third of the way down the
 * viewport. Reaching up past the top keeps a heading the reader has scrolled past reached, so a jump of the page, such
 * as to its end, moves the mark as well.
 */
const REACHED_AREA = '1000000px 0px -67% 0px';

/** The viewport. A reached heading in it sits in the top third. */
const VIEWPORT = '0px';

/** A link of the nav, and the heading of its section. */
interface Section {
    link: HTMLAnchorElement;
    heading: HTMLElement;
}

/**
 * Links to the sections of a long text page, drawn on the `<nav>` it is placed on. Whoever places it projects one
 * `<li>` per section, each holding an `a[dma-on-this-page-link]` to the id of the heading of its section, and the nav
 * puts the items in a list of its own, under its title. The title names the nav through `aria-labelledby`, so
 * assistive technology announces it as the On this page navigation.
 *
 * The nav marks the link of the section in view with `aria-current="location"`: the section that the hash of the
 * address links to while its heading is in the top third of the viewport, or anywhere in the viewport at the end of the
 * page, such as after the reader follows its link or goes Back to it from another page. Otherwise, it marks the last
 * section whose heading has reached the top third, or the first section before the reader reaches it. The hash comes
 * first since the heading after a short section can sit in the top third too, and the end of the page can keep the
 * heading of a last section below it. The nav never marks a link whose heading is missing from the page. It watches the
 * headings, the address, and the end of the page once it has rendered in the browser, so it renders on the server with
 * no link marked. A heading counts as reached once the document scrolls it up, so the page scrolls the document rather
 * than a container of its own.
 *
 * The nav fills the column the page gives it. From the desktop breakpoint up, it shows its title over the links, and
 * sticks near the top of the viewport while the article beside it scrolls. Below it, the links sit in a closed
 * Disclosure, whose summary shows the title. The same links serve both layouts, since content projects only once, so
 * CSS switches between them with no script, and the nav renders the same on the server.
 *
 * The styles reach the summary and the panel of the Disclosure, which emulated encapsulation leaves out, so the
 * component turns encapsulation off and scopes every rule to its own selector instead.
 */
@Component({
    selector: 'nav[dma-on-this-page]',
    templateUrl: './on-this-page.component.html',
    styleUrl: './on-this-page.component.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [DisclosureComponent],
    host: {
        '[attr.aria-labelledby]': 'titleId',
    },
})
export class OnThisPageComponent {
    /** The id of the title, which names the nav. */
    protected readonly titleId = `dma-on-this-page-title-${(navCount++).toString()}`;

    private readonly document = inject(DOCUMENT);
    private readonly location = inject(Location);
    private readonly links = contentChildren<OnThisPageLinkComponent, ElementRef<HTMLAnchorElement>>(
        OnThisPageLinkComponent,
        { descendants: true, read: ElementRef },
    );

    public constructor() {
        const destroyRef = inject(DestroyRef);

        afterNextRender(() => {
            const sections = this.findSections();
            const reached = new Set<Element>();
            const inViewport = new Set<Element>();
            // Keeps `headings` to the headings within `rootMargin` of the viewport, and marks the section in view.
            const createObserver = (rootMargin: string, headings: Set<Element>) =>
                new IntersectionObserver(
                    (entries) => {
                        for (const { target, isIntersecting } of entries) {
                            if (isIntersecting) {
                                headings.add(target);
                            } else {
                                headings.delete(target);
                            }
                        }
                        this.mark(sections, this.findCurrent(sections, reached, inViewport));
                    },
                    { root: this.document, rootMargin },
                );
            const observers = [createObserver(REACHED_AREA, reached), createObserver(VIEWPORT, inViewport)];
            // An observer reports every heading it starts to observe, so starting over reports where each one is now.
            const observeHeadings = () => {
                for (const observer of observers) {
                    for (const { heading } of sections) {
                        observer.unobserve(heading);
                        observer.observe(heading);
                    }
                }
            };

            observeHeadings();
            // A link of the nav or Back can change the hash without scrolling, such as at the end of the page, so the
            // observers start over on each change. They report a frame later, once a jump has scrolled the page, so the
            // nav never marks from where the page was.
            const stopListening = this.location.onUrlChange(observeHeadings);
            // Reaching or leaving the end of the page can change the mark while no heading crosses an area.
            let wasAtEnd = this.isAtEnd();
            const onScroll = () => {
                if (this.isAtEnd() !== wasAtEnd) {
                    wasAtEnd = !wasAtEnd;
                    observeHeadings();
                }
            };

            this.document.addEventListener('scroll', onScroll, { passive: true });

            destroyRef.onDestroy(() => {
                for (const observer of observers) {
                    observer.disconnect();
                }
                stopListening();
                this.document.removeEventListener('scroll', onScroll);
            });
        });
    }

    /** The links whose heading is on the page, each with its heading, in the order of the links. */
    private findSections(): Section[] {
        return this.links().flatMap(({ nativeElement: link }) => {
            const id = decodeURIComponent(link.hash.slice(1));
            const heading = id ? this.document.getElementById(id) : null;

            return heading ? [{ link, heading }] : [];
        });
    }

    /**
     * The section in view: the one that the hash of the address links to while its heading is in the top third of the
     * viewport, or anywhere in the viewport at the end of the page, or else the last section whose heading is reached,
     * or else the first section.
     */
    private findCurrent(sections: Section[], reached: Set<Element>, inViewport: Set<Element>): Section | undefined {
        const linked = this.findLinked(sections);

        if (linked && inViewport.has(linked.heading) && (reached.has(linked.heading) || this.isAtEnd())) {
            return linked;
        }
        return sections.findLast(({ heading }) => reached.has(heading)) ?? sections[0];
    }

    /** Whether the page can't scroll further down, give or take the pixel that a fractional scroll position can miss. */
    private isAtEnd(): boolean {
        return window.scrollY + window.innerHeight >= this.document.documentElement.scrollHeight - 1;
    }

    /** The section that the hash of the address links to, if any. */
    private findLinked(sections: Section[]): Section | undefined {
        const path = this.location.path(true);
        const hashStart = path.indexOf('#');
        const hash = hashStart < 0 ? '' : path.slice(hashStart);

        return sections.find(({ link }) => link.hash === hash);
    }

    /** Marks the link of `current` as the section in view, and the other links as not. */
    private mark(sections: Section[], current: Section | undefined): void {
        for (const { link } of sections) {
            if (link === current?.link) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        }
    }
}
