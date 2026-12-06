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

/** The top third of the viewport, where the heading of the section that the address links to keeps it marked. */
const TOP_THIRD = '0px 0px -67% 0px';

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
 * address links to while its heading is in the top third of the viewport, such as after the reader follows its link or
 * goes Back to it from another page. Otherwise, it marks the last section whose heading has reached the top third, or
 * the first section before the reader reaches it. The hash comes first since the heading after a short section can sit
 * in the top third too. The nav never marks a link whose heading is missing from the page. It watches the headings and
 * the address once it has rendered in the browser, so it renders on the server with no link marked. A heading counts
 * as reached once the document scrolls it up, so the page scrolls the document rather than a container of its own.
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
            const inTopThird = new Set<Element>();
            const markCurrent = () => {
                this.mark(sections, this.findCurrent(sections, reached, inTopThird));
            };
            // Keeps `headings` to the headings within `rootMargin` of the viewport, and marks the section in view.
            const watch = (rootMargin: string, headings: Set<Element>) => {
                const observer = new IntersectionObserver(
                    (entries) => {
                        for (const { target, isIntersecting } of entries) {
                            if (isIntersecting) {
                                headings.add(target);
                            } else {
                                headings.delete(target);
                            }
                        }
                        markCurrent();
                    },
                    { root: this.document, rootMargin },
                );

                for (const { heading } of sections) {
                    observer.observe(heading);
                }

                return observer;
            };
            const observers = [watch(REACHED_AREA, reached), watch(TOP_THIRD, inTopThird)];
            // A link of the nav or Back can change the hash without scrolling, such as at the end of the page. A jump
            // that scrolls reaches the observers only a frame later, so until the heading of the new hash is in the top
            // third, the nav leaves the mark to them rather than mark from where the page was.
            const stopListening = this.location.onUrlChange(() => {
                const linked = this.findLinked(sections);

                if (!linked || inTopThird.has(linked.heading)) {
                    markCurrent();
                }
            });

            destroyRef.onDestroy(() => {
                for (const observer of observers) {
                    observer.disconnect();
                }
                stopListening();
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
     * The section in view: the one that the hash of the address links to while its heading is in the top third, or else
     * the last section whose heading is reached, or else the first section.
     */
    private findCurrent(sections: Section[], reached: Set<Element>, inTopThird: Set<Element>): Section | undefined {
        const linked = this.findLinked(sections);

        if (linked && inTopThird.has(linked.heading)) {
            return linked;
        }
        return sections.findLast(({ heading }) => reached.has(heading)) ?? sections[0];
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
