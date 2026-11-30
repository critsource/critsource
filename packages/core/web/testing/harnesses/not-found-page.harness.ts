import { ComponentHarness } from '@angular/cdk/testing';
import { ButtonHarness, LinkHarness } from '@critsource/ui-web/testing';

/** The box of an action, in pixels from the top left corner of the actions. */
export interface NotFoundPageButtonBox {
    top: number;
    left: number;
    width: number;
    height: number;
}

/** Reads the Not found page: the roll, the eyebrow, title, and intro, the two actions, and the suggestions. */
export class NotFoundPageHarness extends ComponentHarness {
    public static readonly hostSelector = 'dma-not-found-page';

    private readonly messageLocator = this.locatorFor('.message');
    private readonly actionsLocator = this.locatorFor('.actions');
    private readonly buttonElementsLocator = this.locatorForAll(ButtonHarness.hostSelector);
    private readonly rollLocator = this.locatorFor('.roll');
    private readonly rollPartsLocator = this.locatorForAll('.roll > span');
    private readonly eyebrowLocator = this.locatorFor('.eyebrow');
    private readonly headingLocator = this.locatorFor('h1');
    private readonly introLocator = this.locatorFor('.text > p:last-child');
    private readonly buttonsLocator = this.locatorForAll(ButtonHarness);
    private readonly suggestionsLabelLocator = this.locatorFor('.suggestions > p');
    private readonly suggestionLinksLocator = this.locatorForAll(LinkHarness);

    /** The text of the roll, such as `/roll 1d20 → 1, critical miss`: its command and its result, a space apart. */
    public async rollContents(): Promise<string> {
        const parts = await this.rollPartsLocator();

        return (await Promise.all(parts.map(async (part) => await part.text()))).join(' ');
    }

    /** Whether the roll is hidden from assistive technology, since it only decorates the page. */
    public async isRollHidden(): Promise<boolean> {
        return (await (await this.rollLocator()).getAttribute('aria-hidden')) === 'true';
    }

    /** The text of the eyebrow above the title. */
    public async eyebrowContents(): Promise<string> {
        return await (await this.eyebrowLocator()).text();
    }

    /** The text of the level 1 heading of the page. */
    public async headingContents(): Promise<string> {
        return await (await this.headingLocator()).text();
    }

    /** The text of the intro under the title, with its line breaks collapsed. */
    public async introContents(): Promise<string> {
        return (await (await this.introLocator()).text()).replace(/\s+/g, ' ').trim();
    }

    /** The two actions, in order: the home page, then the broken link report. */
    public async getButtons(): Promise<ButtonHarness[]> {
        return await this.buttonsLocator();
    }

    /** The boxes of the two actions, in order, from the top left corner of the actions. */
    public async getButtonBoxes(): Promise<NotFoundPageButtonBox[]> {
        const [actions, buttons] = await Promise.all([
            (await this.actionsLocator()).getDimensions(),
            this.buttonElementsLocator(),
        ]);

        return await Promise.all(
            buttons.map(async (button) => {
                const { top, left, width, height } = await button.getDimensions();

                return { top: top - actions.top, left: left - actions.left, width, height };
            }),
        );
    }

    /** The width of the actions in pixels. */
    public async getActionsWidth(): Promise<number> {
        return (await (await this.actionsLocator()).getDimensions()).width;
    }

    /** The width of the Message block in pixels. */
    public async getMessageWidth(): Promise<number> {
        return (await (await this.messageLocator()).getDimensions()).width;
    }

    /** The text of the label of the suggestions, which also names their navigation. */
    public async suggestionsLabelContents(): Promise<string> {
        return await (await this.suggestionsLabelLocator()).text();
    }

    /** The links of the suggestions, in order. */
    public async getSuggestionLinks(): Promise<LinkHarness[]> {
        return await this.suggestionLinksLocator();
    }
}
