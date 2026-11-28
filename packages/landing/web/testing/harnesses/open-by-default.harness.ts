import { ComponentHarness } from '@angular/cdk/testing';
import { CardHarness, LinkHarness, SectionHarness, SectionIntroHarness } from '@critsource/ui-web/testing';

/** Reads the open-by-default section of the landing page: its section, its intro, its Cards, and its link. */
export class OpenByDefaultHarness extends ComponentHarness {
    public static readonly hostSelector = 'dma-open-by-default';

    private readonly sectionLocator = this.locatorFor(SectionHarness);
    private readonly introLocator = this.locatorFor(SectionIntroHarness);
    private readonly cardsLocator = this.locatorForAll(CardHarness);
    private readonly linkLocator = this.locatorFor(LinkHarness);
    private readonly linkElementLocator = this.locatorFor(LinkHarness.hostSelector);

    public async getSection(): Promise<SectionHarness> {
        return await this.sectionLocator();
    }

    public async getIntro(): Promise<SectionIntroHarness> {
        return await this.introLocator();
    }

    /** The Cards, in the order of the source. */
    public async getCards(): Promise<CardHarness[]> {
        return await this.cardsLocator();
    }

    /** The link to the roadmap that ends the section. */
    public async getLink(): Promise<LinkHarness> {
        return await this.linkLocator();
    }

    /** The `href` of the link to the roadmap. */
    public async getLinkHref(): Promise<string | null> {
        return await (await this.linkElementLocator()).getAttribute('href');
    }
}
