import { Component } from '@angular/core';
import {
    accessibilityLabelUrl,
    commitsUrl,
    newAccessibilityIssueUrl,
    repositoryUrl,
    supportMailto,
} from '@critsource/core-domain';
import {
    ButtonComponent,
    FactsListComponent,
    IconExternalComponent,
    LinkComponent,
    OnThisPageComponent,
    OnThisPageLinkComponent,
    SectionComponent,
    SummaryComponent,
    SummaryTitleComponent,
    TextPageComponent,
} from '@critsource/ui-web';

/**
 * The accessibility statement of the site, as a Text page in a Section: the standard it aims for, what it does to meet
 * it, the barriers it knows of, and how to report one.
 */
@Component({
    selector: 'dma-accessibility-page',
    templateUrl: './accessibility.page.html',
    styleUrl: './accessibility.page.scss',
    imports: [
        ButtonComponent,
        FactsListComponent,
        IconExternalComponent,
        LinkComponent,
        OnThisPageComponent,
        OnThisPageLinkComponent,
        SectionComponent,
        SummaryComponent,
        SummaryTitleComponent,
        TextPageComponent,
    ],
})
export class AccessibilityPage {
    protected readonly supportMailto = supportMailto;
    protected readonly newIssueUrl = newAccessibilityIssueUrl;
    protected readonly labelUrl = accessibilityLabelUrl;
    protected readonly issuesUrl = `${repositoryUrl}/issues`;
    protected readonly historyUrl = `${commitsUrl}/packages/legal/web/src/accessibility.page.html`;
}
