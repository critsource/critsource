import { isPlatformBrowser } from '@angular/common';
import {
    DestroyRef,
    DOCUMENT,
    type EnvironmentProviders,
    inject,
    makeEnvironmentProviders,
    PLATFORM_ID,
    provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationSkipped, NavigationStart, Router, Scroll } from '@angular/router';

/**
 * Handles the `Scroll` events of the router, which `withInMemoryScrolling()` emits, in place of its anchor scrolling,
 * which scrolls with `window.scrollTo()` and so ignores the `scroll-margin` of the target.
 *
 * - When a link or the code navigates to a fragment, such as `/#faq` from FAQ in the header, the section with that id
 *   scrolls into view with `scrollIntoView()`, which honors its `scroll-margin`, and takes focus, as the target of the
 *   Skip link does. A section that can't take focus by itself gets `tabindex="-1"` until it loses focus, so a click
 *   inside it later doesn't focus it.
 * - On Back and Forward to an entry of the router with a fragment, the section scrolls into view again, and focus
 *   stays where it is. The browser restores the position of the entry before the page of the entry renders, which
 *   caps it at the height of the page it leaves.
 * - On Back and Forward to any other entry, such as one that On this page pushes with `location.go`, the browser
 *   restores the position itself.
 *
 * It does nothing on the server.
 */
export function provideSectionScrolling(): EnvironmentProviders {
    return makeEnvironmentProviders([
        provideEnvironmentInitializer(() => {
            if (!isPlatformBrowser(inject(PLATFORM_ID))) {
                return;
            }
            const document = inject(DOCUMENT);
            // The start of the navigation that the next Scroll event ends. A link to the current address skips the
            // navigation, and starts none.
            let start: NavigationStart | undefined;

            inject(Router)
                .events.pipe(takeUntilDestroyed(inject(DestroyRef)))
                .subscribe((event) => {
                    if (event instanceof NavigationStart) {
                        start = event;
                    } else if (event instanceof NavigationSkipped) {
                        start = undefined;
                    } else if (event instanceof Scroll && event.anchor && event.scrollBehavior !== 'manual') {
                        const section = document.getElementById(event.anchor);

                        if (start?.navigationTrigger !== 'popstate') {
                            goToSection(section);
                        } else if (start.restoredState) {
                            section?.scrollIntoView();
                        }
                    }
                });
        }),
    ]);
}

function goToSection(section: HTMLElement | null): void {
    if (!section) {
        return;
    }
    section.scrollIntoView();

    if (!section.hasAttribute('tabindex')) {
        section.setAttribute('tabindex', '-1');
        section.addEventListener(
            'blur',
            () => {
                section.removeAttribute('tabindex');
            },
            { once: true },
        );
    }
    section.focus({ preventScroll: true });
}
