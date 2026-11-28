import { type ElementDimensions } from '@angular/cdk/testing';
import { Component, signal } from '@angular/core';
import { type ComponentFixture } from '@angular/core/testing';
import { page } from 'vitest/browser';
import { OpenByDefaultComponent } from './open-by-default.component';
import { OpenByDefaultHarness } from '@critsource/landing-web/testing';
import { type CardHarness, readColorToken, setupTestEnvironment } from '@critsource/ui-web/testing';

/** The Cards of the section, each with its title, text, and chips, in the order they draw. */
const CARDS = [
    {
        title: 'Free and open source',
        text: 'MIT-licensed code on GitHub. Anyone can read it, run it, or improve it.',
        chips: [],
    },
    {
        title: 'SRD 5.1 and your homebrew',
        text: 'The 2014 fifth-edition rules from the SRD 5.1, with your own spells, monsters, and items on top.',
        chips: [],
    },
    {
        title: 'Your data stays yours',
        text: 'Export everything you make, whenever you want.',
        chips: ['Planned'],
    },
    {
        title: 'Run it yourself',
        text: 'Host your own copy if you prefer. The hosted version gets the most support.',
        chips: ['Planned'],
    },
];

type CardBoxes = [ElementDimensions, ElementDimensions, ElementDimensions, ElementDimensions];

/** Where each of the four Cards sits on the page, in the order of the source. */
async function getCardBoxes(harness: OpenByDefaultHarness): Promise<CardBoxes> {
    const boxes = await Promise.all(
        (await harness.getCards()).map(async (card) => await (await card.host()).getDimensions()),
    );

    expect(boxes).toHaveLength(4);
    return boxes as CardBoxes;
}

/** The Card with the given title. */
async function getCard(harness: OpenByDefaultHarness, title: string): Promise<CardHarness> {
    const cards = await harness.getCards();
    const titles = await Promise.all(cards.map((card) => card.getText('title')));
    const card = cards[titles.indexOf(title)];

    if (!card) {
        throw new Error(`The section has no Card "${title}".`);
    }
    return card;
}

describe('OpenByDefaultComponent', () => {
    @Component({
        template: `<dma-open-by-default [style.inline-size]="inlineSize()" />`,
        imports: [OpenByDefaultComponent],
    })
    class TestComponent {
        public readonly inlineSize = signal<string | null>(null);
    }

    async function setupTest() {
        const { fixture, harness } = await setupTestEnvironment({ host: TestComponent, harness: OpenByDefaultHarness });

        return { fixture, harness };
    }

    /** Narrows the section, so the column of its content, which holds the Cards, is the given width in px. */
    async function setColumnWidth(
        fixture: ComponentFixture<TestComponent>,
        harness: OpenByDefaultHarness,
        width: number,
    ): Promise<void> {
        const host = await (await harness.host()).getDimensions();
        const content = await (await harness.getSection()).getContentBox();

        fixture.componentInstance.inlineSize.set(`${String(width + host.width - content.width)}px`);
        expect((await (await harness.getSection()).getContentBox()).width).toBeCloseTo(width);
    }

    const { innerWidth, innerHeight } = window;

    afterEach(async () => {
        await page.viewport(innerWidth, innerHeight);
    });

    it('should introduce the section with a level 2 heading and the intro', async () => {
        const { harness } = await setupTest();

        const intro = await harness.getIntro();

        expect(await intro.getText('eyebrow')).toBe('Open by default');
        expect(await intro.getText('heading')).toBe('Built in the open, and yours to keep');
        expect(await intro.getText('intro')).toBe(
            'The code is public, the rules content comes from the SRD 5.1, and two of the promises below are still planned. The roadmap shows what comes next.',
        );
        await expect.element(page.getByRole('heading', { level: 2 })).toBeInTheDocument();
    });

    it('should fill the section with the surface background', async () => {
        const { harness } = await setupTest();

        const { background } = await (await harness.getSection()).getLook();

        expect(background).toBe(readColorToken('--color-background-surface'));
    });

    it('should make the four promises in raised Cards, each under a level 3 heading', async () => {
        const { harness } = await setupTest();

        const cards = await Promise.all(
            (await harness.getCards()).map(async (card) => ({
                title: await card.getText('title'),
                text: await card.getText('text'),
                chips: await Promise.all((await card.getChips()).map((chip) => chip.getText())),
            })),
        );
        const backgrounds = await Promise.all(
            (await harness.getCards()).map(async (card) => (await card.getLook()).background),
        );

        expect(cards).toEqual(CARDS);
        expect(backgrounds).toEqual(CARDS.map(() => readColorToken('--color-background-raised')));
        await expect.element(page.getByRole('heading', { level: 3, name: 'Run it yourself' })).toBeInTheDocument();
    });

    it('should list the Cards, so assistive technology reads how many there are', async () => {
        await setupTest();

        const list = page.getByRole('list');

        await expect.element(list).toBeInTheDocument();
        expect(list.getByRole('listitem').elements()).toHaveLength(CARDS.length);
    });

    it('should mark the promises that are not built yet with a status Chip', async () => {
        const { harness } = await setupTest();

        const chips = [
            ...(await (await getCard(harness, 'Your data stays yours')).getChips()),
            ...(await (await getCard(harness, 'Run it yourself')).getChips()),
        ];
        const looks = await Promise.all(chips.map((chip) => chip.getLook()));

        expect(looks.map(({ borderColor }) => borderColor)).toEqual([
            readColorToken('--color-border-control'),
            readColorToken('--color-border-control'),
        ]);
    });

    it('should name no price, plan, or tier', async () => {
        const { harness } = await setupTest();

        const text = await (await harness.getSection()).getText();

        expect(text).not.toMatch(/\b(price|pricing|paid|free tier|plan|plans|tier|subscription)\b/i);
    });

    it('should end with a standalone link to the roadmap', async () => {
        const { harness } = await setupTest();

        const link = await harness.getLink();

        expect(await link.getText()).toBe('Read the roadmap');
        expect(await link.hasArrow()).toBe(true);
        expect(await harness.getLinkHref()).toBe('https://github.com/critsource/critsource/blob/main/ROADMAP.md');
    });

    describe.each([
        { viewport: 'Mobile', width: 390 },
        { viewport: 'Tablet', width: 768 },
    ])('at the $viewport viewport', ({ width: viewportWidth }) => {
        beforeEach(async () => {
            await page.viewport(viewportWidth, 844);
        });

        it('should stack the Cards 12 px apart at the full width of the content', async () => {
            const { harness } = await setupTest();

            const { width } = await (await harness.getSection()).getContentBox();
            const [first, second, third, fourth] = await getCardBoxes(harness);

            expect([first, second, third, fourth].map((box) => box.width)).toEqual(CARDS.map(() => width));
            expect(second.top - (first.top + first.height)).toBeCloseTo(12);
            expect(third.top - (second.top + second.height)).toBeCloseTo(12);
            expect(fourth.top - (third.top + third.height)).toBeCloseTo(12);
        });
    });

    describe('on narrow screens', () => {
        beforeEach(async () => {
            await page.viewport(390, 844);
        });

        it('should show the intro', async () => {
            const { harness } = await setupTest();

            const { top, bottom } = await (await harness.getIntro()).getBox('intro');

            expect(bottom - top).toBeGreaterThan(0);
        });

        it('should keep the Cards in the column when it is narrower than the minimum width of Card', async () => {
            const { fixture, harness } = await setupTest();

            await setColumnWidth(fixture, harness, 265);
            const boxes = await getCardBoxes(harness);

            expect(boxes.map((box) => box.width)).toEqual([
                expect.closeTo(265),
                expect.closeTo(265),
                expect.closeTo(265),
                expect.closeTo(265),
            ]);
        });

        it('should set each Planned Chip on a row of its own, below the title and text of its Card', async () => {
            const { harness } = await setupTest();

            const placements = await Promise.all(
                ['Your data stays yours', 'Run it yourself'].map(async (title) => {
                    const card = await getCard(harness, title);
                    const [text, chips] = await Promise.all([card.getBox('text'), card.getChipBoxes()]);

                    return chips.map((chip) => chip.top - text.bottom);
                }),
            );

            expect(placements).toEqual([[expect.closeTo(12)], [expect.closeTo(12)]]);
        });
    });

    describe('on medium screens', () => {
        beforeEach(async () => {
            await page.viewport(1280, 900);
        });

        it('should set the Cards in two columns 24 px apart until four fit, rather than three', async () => {
            const { harness } = await setupTest();

            const [first, second, third] = await getCardBoxes(harness);

            expect(second.left - (first.left + first.width)).toBeCloseTo(24);
            expect(second.top).toBe(first.top);
            expect(third.left).toBe(first.left);
            expect(third.top - (first.top + first.height)).toBeCloseTo(24);
        });
    });

    describe('on wide screens', () => {
        beforeEach(async () => {
            await page.viewport(1440, 900);
        });

        it('should set the four Cards side by side 24 px apart, at the same width and height', async () => {
            const { harness } = await setupTest();

            const [first, ...rest] = await getCardBoxes(harness);
            const gaps = rest.map((box, index) => {
                const before = index === 0 ? first : rest[index - 1];

                return before ? box.left - (before.left + before.width) : null;
            });

            expect(gaps).toEqual([expect.closeTo(24), expect.closeTo(24), expect.closeTo(24)]);
            expect(rest.map((box) => [box.top, box.width, box.height])).toEqual(
                rest.map(() => [first.top, first.width, first.height]),
            );
        });

        it('should keep two columns until the column fits four Cards at the minimum width of Card', async () => {
            const { fixture, harness } = await setupTest();

            await setColumnWidth(fixture, harness, 1191);
            const [first, second, third] = await getCardBoxes(harness);

            expect(second.top).toBe(first.top);
            expect(third.left).toBe(first.left);
        });

        it('should set four columns that fit the column once it is wide enough for them', async () => {
            const { fixture, harness } = await setupTest();

            await setColumnWidth(fixture, harness, 1192);
            const [first, second, third, fourth] = await getCardBoxes(harness);

            expect([second.top, third.top, fourth.top]).toEqual([first.top, first.top, first.top]);
            expect(fourth.left + fourth.width - first.left).toBeCloseTo(1192, 1);
        });

        it('should keep the link to the roadmap 40 px under the Cards, at the width of its label', async () => {
            const { harness } = await setupTest();

            const [first] = await getCardBoxes(harness);
            const { width } = await (await harness.getSection()).getContentBox();
            const link = await (await (await harness.getLink()).host()).getDimensions();

            expect(link.top - (first.top + first.height)).toBeCloseTo(40);
            expect(link.width).toBeLessThan(width / 4);
        });
    });
});
