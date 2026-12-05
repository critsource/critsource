import { Location } from '@angular/common';
import { computed, DestroyRef, inject, type Signal, signal } from '@angular/core';

/**
 * The `href` that a link to a part of the current page renders, from the one its author wrote. The `<base href>` of the
 * app resolves a bare fragment, such as `#main`, against the root, so a link that follows it leaves any other page. A
 * fragment becomes the path of the current page, with the base and the query, plus that fragment, such as
 * `/privacy#main`, and follows the path as the app navigates. Any other `href`, such as `/rules`, stays as written.
 */
export function injectPageHref(href: Signal<string>): Signal<string> {
    const location = inject(Location);
    const path = signal(location.path());
    const stopListening = location.onUrlChange(() => {
        path.set(location.path());
    });

    inject(DestroyRef).onDestroy(stopListening);

    return computed(() => {
        const authoredHref = href();

        return authoredHref.startsWith('#') ? location.prepareExternalUrl(path() + authoredHref) : authoredHref;
    });
}
