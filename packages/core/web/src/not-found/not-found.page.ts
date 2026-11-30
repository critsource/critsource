import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { newBugUrl, roadmapUrl } from '@critsource/core-domain';
import { ButtonComponent, IconExternalComponent, LinkComponent, SectionComponent } from '@critsource/ui-web';
import { filter } from 'rxjs';

/**
 * The page for every path that no route matches. nginx serves its prerendered copy, `not-found/index.html`, with status
 * 404 for each unknown path under the base path, and the router renders the same component at `**` once the app boots,
 * so the page hydrates without a mismatch. It follows the rules of ADR 0013 for a prerendered page: the roll is fixed
 * text, and the page reads the path only in `afterNextRender`, so the prerendered markup is the same for every path.
 *
 * It draws the Message page layout of Penpot in a Section: a decorative roll, the eyebrow, title, and intro, the two
 * actions, and the suggestions.
 *
 * The prerendered page serves every unknown path, so it knows none of them and links the empty Bug form. Once the app
 * boots, the Report a broken link action opens the form with the missing URL in its title and description. The URL
 * leaves out the query and the fragment, which can hold data that the reader never meant to post in a public issue.
 * The router reuses the page when it moves from one unknown path to another, so the link follows each navigation.
 */
@Component({
    selector: 'dma-not-found-page',
    templateUrl: './not-found.page.html',
    styleUrl: './not-found.page.scss',
    imports: [ButtonComponent, IconExternalComponent, LinkComponent, RouterLink, SectionComponent],
})
export class NotFoundPage {
    private readonly document = inject(DOCUMENT);

    protected readonly reportUrl = signal(newBugUrl);
    protected readonly roadmapUrl = roadmapUrl;

    public constructor() {
        const router = inject(Router);
        const destroyRef = inject(DestroyRef);

        afterNextRender(() => {
            this.fillReport();
            router.events
                .pipe(
                    filter((event) => event instanceof NavigationEnd),
                    takeUntilDestroyed(destroyRef),
                )
                .subscribe(() => {
                    this.fillReport();
                });
        });
    }

    /** Points the report at the Bug form, with the current address, without its query and fragment, filled in. */
    private fillReport(): void {
        const { origin, pathname } = this.document.location;
        const missingUrl = `${origin}${pathname}`;

        const url = new URL(newBugUrl);
        url.searchParams.set('title', `${missingUrl} opens the Not found page`);
        url.searchParams.set(
            'description',
            `The link ${missingUrl} opens the Not found page.\n\nI found the link on: `,
        );

        this.reportUrl.set(url.href);
    }
}
