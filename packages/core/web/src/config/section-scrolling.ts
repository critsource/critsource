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
import { NavigationEnd, NavigationSkipped, NavigationStart, Router, Scroll } from '@angular/router';

/**
 * Handles the `Scroll` events of the router, which `withInMemoryScrolling()` emits, in place of its anchor scrolling,
 * which scrolls with `window.scrollTo()` and so ignores the `scroll-margin` of the target.
 *
 * - When a link or the code navigates to a fragment, such as `/#faq` from FAQ in the header, the element with that id
 *   scrolls into view with `scrollIntoView()`, which honors its `scroll-margin`, and takes focus, as the target of the
 *   Skip link does. An element that can't take focus by itself gets `tabindex="-1"` until it loses focus, so a click
 *   inside it later doesn't focus it.
 * - On Back and Forward to a fragment on another page, the element scrolls into view again, and focus stays where it
 *   is. The reader returns to the top of the element rather than to where they were in it, since the browser restores
 *   the position of the entry before the page of the entry renders, which caps it at the height of the page it leaves.
 * - On Back and Forward within the page, such as between the entries that On this page pushes with `location.go`, the
 *   handler leaves the position to the browser. It tells this case by the path rather than by the state of the
 *   entry, since the router stamps a `navigationId` on every entry it returns to.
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
            const router = inject(Router);
            // What the next Scroll event does with the element of its fragment: go to it, only scroll it into view, or
            // leave it to the browser.
            let action: 'go' | 'scroll' | 'none' = 'go';
            // The path of the page shown, without its fragment.
            let page: string | undefined;

            router.events.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe((event) => {
                if (event instanceof NavigationStart) {
                    if (event.navigationTrigger !== 'popstate') {
                        action = 'go';
                    } else {
                        action = pathOf(event.url) === page ? 'none' : 'scroll';
                    }
                } else if (event instanceof NavigationSkipped) {
                    // A navigation to the current address starts none, so its trigger comes from the router. Back and
                    // Forward to it stay within the page.
                    action = router.currentNavigation()?.trigger === 'popstate' ? 'none' : 'go';
                } else if (event instanceof NavigationEnd) {
                    page = pathOf(event.urlAfterRedirects);
                } else if (event instanceof Scroll && event.anchor && event.scrollBehavior !== 'manual') {
                    const target = document.getElementById(event.anchor);

                    if (action === 'go') {
                        goTo(target);
                    } else if (action === 'scroll') {
                        target?.scrollIntoView();
                    }
                }
            });
        }),
    ]);
}

function pathOf(url: string): string {
    return url.replace(/#.*$/, '');
}

function goTo(target: HTMLElement | null): void {
    if (!target) {
        return;
    }
    target.scrollIntoView();

    if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
        target.addEventListener(
            'blur',
            () => {
                target.removeAttribute('tabindex');
            },
            { once: true },
        );
    }
    target.focus({ preventScroll: true });
}
