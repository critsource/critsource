import { Component } from '@angular/core';
import { roadmapUrl } from '@critsource/core-domain';
import {
    CardComponent,
    ChipComponent,
    LinkComponent,
    SectionComponent,
    SectionIntroComponent,
} from '@critsource/ui-web';

/**
 * The open-by-default section of the landing page: four Cards that say what Critsource promises about its code, its
 * rules, your data, and where it runs, and a link to the roadmap. A Planned Chip marks the export and self-hosting
 * promises, which are not built yet, and stays until each ships. The section names no price, plan, or tier.
 */
@Component({
    selector: 'dma-open-by-default',
    templateUrl: './open-by-default.component.html',
    styleUrl: './open-by-default.component.scss',
    imports: [CardComponent, ChipComponent, LinkComponent, SectionComponent, SectionIntroComponent],
})
export class OpenByDefaultComponent {
    protected readonly roadmapUrl = roadmapUrl;
}
