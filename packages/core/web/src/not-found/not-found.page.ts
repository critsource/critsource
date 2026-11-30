import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { newBugUrl, roadmapUrl } from '@critsource/core-domain';
import { ButtonComponent, IconExternalComponent, LinkComponent, SectionComponent } from '@critsource/ui-web';

/**
 * The page for every path that no route matches. nginx serves its prerendered copy, `not-found/index.html`, with status
 * 404 for each unknown path under the base path, and the router renders the same component at `**` once the app boots,
 * so the page hydrates without a mismatch. It follows the rules of ADR 0013 for a prerendered page: the roll is fixed
 * text, and the page reads nothing from the path.
 *
 * It draws the Message page layout of Penpot in a Section: a decorative roll, the eyebrow, title, and intro, the two
 * actions, and the suggestions.
 */
@Component({
    selector: 'dma-not-found-page',
    templateUrl: './not-found.page.html',
    styleUrl: './not-found.page.scss',
    imports: [ButtonComponent, IconExternalComponent, LinkComponent, RouterLink, SectionComponent],
})
export class NotFoundPage {
    protected readonly newBugUrl = newBugUrl;
    protected readonly roadmapUrl = roadmapUrl;
}
