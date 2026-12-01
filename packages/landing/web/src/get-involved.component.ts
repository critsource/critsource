import { Component } from '@angular/core';
import { codeOfConductUrl, contributingUrl, discussionsUrl, repositoryUrl } from '@critsource/core-domain';
import { ButtonComponent, LinkComponent, SectionComponent, SectionIntroComponent } from '@critsource/ui-web';

/**
 * The get-involved section of the landing page: three cards, one for each way to take part before the app launches.
 * Follow the project stars the repository, with the hint on how to watch its releases under the button. Share an idea
 * opens Discussions, and Help build it links to the contributing guide and the code of conduct. The section collects
 * no personal data: every way in leads to GitHub.
 */
@Component({
    selector: 'dma-get-involved',
    templateUrl: './get-involved.component.html',
    styleUrl: './get-involved.component.scss',
    imports: [ButtonComponent, LinkComponent, SectionComponent, SectionIntroComponent],
})
export class GetInvolvedComponent {
    protected readonly repositoryUrl = repositoryUrl;
    protected readonly discussionsUrl = discussionsUrl;
    protected readonly contributingUrl = contributingUrl;
    protected readonly codeOfConductUrl = codeOfConductUrl;
}
