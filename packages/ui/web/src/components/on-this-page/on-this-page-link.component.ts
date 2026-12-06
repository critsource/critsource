import { Location } from '@angular/common';
import { Component, DOCUMENT, inject, input } from '@angular/core';
import { injectPageHref } from '../page-href';
import { isPlainClick } from '../plain-click';

/** The attribute that marks the heading while it has focus, so the styles of the nav draw its focus ring. */
const targetAttribute = 'data-dma-on-this-page-target';

/**
 * A link to a section of the page in On this page, drawn on the `<a>` it is placed on. Whoever places it sets `href` to
 * the id of the heading of the section, such as `#your-rights`, and the link renders it as the path of the page plus
 * that hash, such as `/privacy#your-rights`, so the link works without JavaScript and when opened in a new tab. The nav
 * sets `aria-current="location"` on the link of the section in view.
 */
@Component({
    selector: 'a[dma-on-this-page-link]',
    templateUrl: './on-this-page-link.component.html',
    styleUrl: './on-this-page-link.component.scss',
    host: {
        '[attr.href]': 'pageHref()',
        '(click)': 'goToSection($event)',
    },
})
export class OnThisPageLinkComponent {
    public readonly href = input.required<string>();

    private readonly document = inject(DOCUMENT);
    private readonly location = inject(Location);

    protected readonly pageHref = injectPageHref(this.href);

    /**
     * Scrolls the heading that `href` names into view and moves focus to it, rather than following the link. The
     * address becomes the path of the page with the hash, so the section stays linkable. When that adds an entry to
     * the history, Back returns to where the reader was before the click. When the heading can't take focus by itself,
     * it gets `tabindex="-1"` and the mark that draws its focus ring until it loses focus. A heading with a `tabindex`
     * of its own keeps its own focus style. A click with a modifier key or another button stays with the browser, such
     * as Ctrl+click (Cmd+click on macOS) for a new tab.
     */
    protected goToSection(event: MouseEvent): void {
        const href = this.href();

        if (!isPlainClick(event)) {
            return;
        }
        if (!href.startsWith('#')) {
            return;
        }
        const heading = this.document.getElementById(decodeURIComponent(href.slice(1)));

        if (!heading) {
            return;
        }
        event.preventDefault();

        // The browser saves the scroll position of the entry it leaves as the new entry is pushed, so the push comes
        // before the scroll, and Back returns to where the reader was rather than to the section.
        const url = this.location.path() + href;

        if (this.location.path(true) !== url) {
            this.location.go(url);
        }
        heading.scrollIntoView();
        if (!heading.hasAttribute('tabindex')) {
            heading.setAttribute('tabindex', '-1');
            heading.setAttribute(targetAttribute, '');
            heading.addEventListener(
                'blur',
                () => {
                    heading.removeAttribute('tabindex');
                    heading.removeAttribute(targetAttribute);
                },
                { once: true },
            );
        }
        heading.focus({ preventScroll: true });
    }
}
