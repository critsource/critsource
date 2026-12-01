import { Component } from '@angular/core';
import { commitsUrl, supportEmail, supportMailto } from '@critsource/core-domain';
import {
    DataTableComponent,
    LinkComponent,
    OnThisPageComponent,
    OnThisPageLinkComponent,
    SectionComponent,
    SummaryComponent,
    SummaryTitleComponent,
    TextPageComponent,
} from '@critsource/ui-web';

/**
 * The privacy statement of the site, as a Text page in a Section: what personal data the site processes, who else sees
 * it, and the rights of the reader. `docs/privacy.md` lists where each promise is enforced, so a change to what the
 * site processes updates the text, that guide, and the Last updated date together.
 */
@Component({
    selector: 'dma-privacy-page',
    templateUrl: './privacy.page.html',
    imports: [
        DataTableComponent,
        LinkComponent,
        OnThisPageComponent,
        OnThisPageLinkComponent,
        SectionComponent,
        SummaryComponent,
        SummaryTitleComponent,
        TextPageComponent,
    ],
})
export class PrivacyPage {
    protected readonly supportEmail = supportEmail;
    protected readonly supportMailto = supportMailto;
    protected readonly githubPrivacyUrl =
        'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
    protected readonly authorityUrl = 'https://www.autoriteitpersoonsgegevens.nl/en';
    protected readonly historyUrl = `${commitsUrl}/packages/legal/web/src/privacy.page.html`;
}
