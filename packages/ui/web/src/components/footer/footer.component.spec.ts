import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { page } from 'vitest/browser';
import { FooterComponent } from './footer.component';
import { LinkComponent } from '../link';
import { LinkGroupComponent } from '../link-group';
import { Theme } from '../../theme';
import {
    FooterHarness,
    InMemoryStorage,
    provideBrowserStorage,
    readColorToken,
    setupTestEnvironment,
} from '@critsource/ui-web/testing';

const LICENSE = '© Critsource contributors. Released under the MIT License.';

const ATTRIBUTION =
    'This work includes material taken from the System Reference Document 5.1 ("SRD 5.1") by Wizards of the Coast LLC ' +
    'and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the ' +
    'Creative Commons Attribution 4.0 International License available at ' +
    'https://creativecommons.org/licenses/by/4.0/legalcode.';

const NOTICE =
    'Critsource is an unofficial fan project and is not affiliated with Wizards of the Coast. Dungeons & Dragons and D&D ' +
    'are trademarks of Wizards of the Coast LLC.';

describe('FooterComponent', () => {
    @Component({
        template: `
            <footer dma-footer>
                <nav aria-labelledby="footer-project">
                    <dma-link-group>
                        <h2 id="footer-project">Project</h2>
                        <li><a dma-link kind="quiet" href="#">Roadmap</a></li>
                        <li><a dma-link kind="quiet" href="#">Changelog</a></li>
                        <li><a dma-link kind="quiet" href="#">Source on GitHub</a></li>
                    </dma-link-group>
                </nav>
                <nav aria-labelledby="footer-community">
                    <dma-link-group>
                        <h2 id="footer-community">Community</h2>
                        <li><a dma-link kind="quiet" href="#">Discussions</a></li>
                        <li><a dma-link kind="quiet" href="#">Contributing</a></li>
                        <li><a dma-link kind="quiet" href="#">Code of conduct</a></li>
                        <li><a dma-link kind="quiet" href="#">support&#64;critsource.com</a></li>
                    </dma-link-group>
                </nav>
                <nav aria-labelledby="footer-legal">
                    <dma-link-group>
                        <h2 id="footer-legal">Legal</h2>
                        <li><a dma-link kind="quiet" href="#">MIT License</a></li>
                        <li><a dma-link kind="quiet" href="#">Privacy</a></li>
                        <li><a dma-link kind="quiet" href="#">Accessibility</a></li>
                    </dma-link-group>
                </nav>
                <p>Not a column</p>
            </footer>
        `,
        imports: [FooterComponent, LinkGroupComponent, LinkComponent],
    })
    class TestComponent {}

    async function setupTest() {
        const { harness } = await setupTestEnvironment({
            host: TestComponent,
            harness: FooterHarness,
            providers: [provideBrowserStorage(new InMemoryStorage())],
        });

        TestBed.tick();

        return { harness };
    }

    it('should be the contentinfo landmark of the page', async () => {
        await setupTest();

        await expect.element(page.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('should project each column as a navigation named by its heading, in order', async () => {
        const { harness } = await setupTest();
        const groups = await harness.getLinkGroups();

        expect(await Promise.all(groups.map((group) => group.getHeadingText()))).toEqual([
            'Project',
            'Community',
            'Legal',
        ]);
        for (const name of ['Project', 'Community', 'Legal']) {
            await expect.element(page.getByRole('navigation', { name, exact: true })).toBeInTheDocument();
        }
    });

    it('should drop projected content other than the columns', async () => {
        await setupTest();

        await expect.element(page.getByText('Not a column')).not.toBeInTheDocument();
    });

    it('should show the small full logo and the tagline as its brand', async () => {
        const { harness } = await setupTest();
        const logo = await harness.getLogo();

        expect(await logo.getName()).toBe('Critsource');
        expect(await logo.getWordmarkText()).toBe('Critsource');
        expect(await logo.getMarkSize()).toEqual({ width: 32, height: 32 });
        expect(await harness.getText('tagline')).toBe(
            'An open-source app for players and dungeon masters of D&D 5th edition.',
        );
    });

    it('should show the license line and the SRD 5.1 attribution word for word', async () => {
        const { harness } = await setupTest();

        expect(await harness.getText('license')).toBe(LICENSE);
        expect(await harness.getText('attribution')).toBe(ATTRIBUTION);
    });

    it('should show the unofficial notice word for word, on the line below the SRD 5.1 attribution', async () => {
        const { harness } = await setupTest();
        const [attribution, notice] = await Promise.all([harness.getBox('attribution'), harness.getBox('notice')]);

        expect(await harness.getText('notice')).toBe(NOTICE);
        expect(notice.top - (attribution.top + attribution.height)).toBeCloseTo(0);
    });

    it('should link both URLs of the attribution, underlined', async () => {
        const { harness } = await setupTest();
        const urls = [
            'https://dnd.wizards.com/resources/systems-reference-document',
            'https://creativecommons.org/licenses/by/4.0/legalcode',
        ];

        expect(await harness.getAttributionLinks()).toEqual(
            urls.map((url) => ({ text: url, href: url, underlined: true })),
        );
    });

    it('should hold a Theme picker that shows the label of each option', async () => {
        const { harness } = await setupTest();
        const picker = await harness.getThemePicker();
        const options = await picker.getOptions();

        expect(await picker.getThemes()).toEqual(['system', 'light', 'dark']);
        expect(await Promise.all(options.map((option) => option.isLabelShown()))).toEqual([true, true, true]);
    });

    it('should draw its background, the divider line, and its own texts from the tokens', async () => {
        const { harness } = await setupTest();
        const muted = { color: readColorToken('--color-foreground-muted'), fontSize: '14px' };
        const look = await harness.getLook();

        expect(look.background).toBe(readColorToken('--color-background-footer'));
        expect(look.dividerColor).toBe(readColorToken('--color-border-divider'));
        expect(look.dividerWidth).toBe('1px');
        for (const part of ['tagline', 'license', 'attribution', 'notice'] as const) {
            expect(await harness.getTextLook(part)).toEqual(muted);
        }
    });

    // The divider sits on the footer background, so in no theme may the two share a color.
    describe.each([Theme.Dark, Theme.Light])('in the %s theme', (theme) => {
        afterEach(() => {
            document.documentElement.removeAttribute('data-theme');
        });

        it('should draw the divider line in another color than its background', async () => {
            const { harness } = await setupTest();

            document.documentElement.setAttribute('data-theme', theme);
            const look = await harness.getLook();

            expect(getComputedStyle(document.documentElement).colorScheme).toBe(theme);
            expect(look.dividerColor).not.toBe(look.background);
        });
    });

    describe('on narrow screens', () => {
        it('should pad itself 48 px above and below, and 20 px at the sides', async () => {
            const { harness } = await setupTest();

            expect((await harness.getLook()).padding).toBe('48px 20px');
        });

        it('should stack the columns 32 px below the brand', async () => {
            const { harness } = await setupTest();
            const [brand, groups] = await Promise.all([harness.getBox('brand'), harness.getBox('groups')]);

            expect(brand.top).toBe(48);
            expect(brand.left).toBe(20);
            expect(groups.top - (brand.top + brand.height)).toBeCloseTo(32);
            expect(groups.left).toBe(20);
        });

        it('should keep the links of each column on 24 px rows, 8 px apart', async () => {
            const { harness } = await setupTest();

            for (const group of await harness.getLinkGroups()) {
                const items = await group.getItemBoxes();

                for (const [index, item] of items.entries()) {
                    const previous = items[index - 1];

                    expect(item.bottom - item.top).toBeCloseTo(24);
                    if (previous) {
                        expect(item.top - previous.bottom).toBeCloseTo(8);
                    }
                }
            }
        });

        // Mobile in Penpot is 390 px wide, where the first two columns fit side by side and the third wraps below them.
        describe('at 390 px', () => {
            const { innerWidth, innerHeight } = window;

            beforeEach(async () => {
                await page.viewport(390, 844);
            });

            afterEach(async () => {
                await page.viewport(innerWidth, innerHeight);
            });

            it('should wrap the columns two by two, 32 px apart both ways', async () => {
                const { harness } = await setupTest();
                const [project, community, legal] = await harness.getColumnBoxes();

                if (!project || !community || !legal) {
                    throw new Error('Expected three columns.');
                }
                const firstRowBottom = Math.max(project.top + project.height, community.top + community.height);

                expect(project.left).toBe(20);
                expect(community.top).toBe(project.top);
                expect(community.left - (project.left + project.width)).toBeCloseTo(32);
                expect(legal.left).toBe(20);
                expect(legal.top - firstRowBottom).toBeCloseTo(32);
            });
        });

        it('should let the tagline fill the width of the footer', async () => {
            const { harness } = await setupTest();
            const [tagline, width] = await Promise.all([harness.getBox('tagline'), harness.getWidth()]);

            expect(tagline.width).toBeCloseTo(width - 2 * 20, 0);
        });

        it('should put the divider 32 px below the columns and above the legal text', async () => {
            const { harness } = await setupTest();
            const [groups, bottom, legal] = await Promise.all([
                harness.getBox('groups'),
                harness.getBox('bottom'),
                harness.getBox('legal'),
            ]);

            expect(bottom.top - (groups.top + groups.height)).toBeCloseTo(32);
            expect(legal.top - bottom.top).toBeCloseTo(33);
        });

        it('should stack the Theme picker 24 px below the legal text, filling the width with equal options', async () => {
            const { harness } = await setupTest();
            const [width, legal, picker, options] = await Promise.all([
                harness.getWidth(),
                harness.getBox('legal'),
                harness.getBox('themePicker'),
                harness.getThemePicker().then((themePicker) => themePicker.getOptions()),
            ]);
            const sizes = await Promise.all(options.map((option) => option.getSize()));

            expect(picker.top - (legal.top + legal.height)).toBeCloseTo(24);
            expect(picker.left).toBe(20);
            expect(picker.width).toBeCloseTo(width - 40);
            expect(legal.width).toBeCloseTo(width - 40);
            for (const size of sizes) {
                expect(size.width).toBeCloseTo(sizes[0]?.width ?? Number.NaN, 1);
            }
        });
    });

    describe.each([
        { width: 280, labelsShown: false },
        { width: 320, labelsShown: false },
        { width: 360, labelsShown: true },
    ])('at $width px', ({ width, labelsShown }) => {
        const { innerWidth, innerHeight } = window;

        beforeEach(async () => {
            await page.viewport(width, 800);
        });

        afterEach(async () => {
            await page.viewport(innerWidth, innerHeight);
        });

        it(`should show the Theme picker with ${labelsShown ? 'labels' : 'icons'}, inside its border`, async () => {
            const { harness } = await setupTest();
            const picker = await harness.getThemePicker();
            const options = await picker.getOptions();

            expect(await Promise.all(options.map((option) => option.isLabelShown()))).toEqual(
                options.map(() => labelsShown),
            );
            expect(await picker.getOverflow()).toBeCloseTo(0, 0);
        });

        it('should keep every column inside its padding', async () => {
            const { harness } = await setupTest();
            const [footerWidth, columns] = await Promise.all([harness.getWidth(), harness.getColumnBoxes()]);

            for (const column of columns) {
                expect(column.left).toBeGreaterThanOrEqual(20);
                expect(column.left + column.width).toBeLessThanOrEqual(footerWidth - 20);
            }
        });
    });

    describe('on wide screens', () => {
        const { innerWidth, innerHeight } = window;

        beforeEach(async () => {
            await page.viewport(1440, 900);
        });

        afterEach(async () => {
            await page.viewport(innerWidth, innerHeight);
        });

        it('should pad itself 48 px above and below, and 120 px at the sides', async () => {
            const { harness } = await setupTest();

            expect((await harness.getLook()).padding).toBe('48px 120px');
        });

        it('should put the brand at the start and the columns at the end, 48 px apart in one row', async () => {
            const { harness } = await setupTest();
            const [width, brand, groups, columns] = await Promise.all([
                harness.getWidth(),
                harness.getBox('brand'),
                harness.getBox('groups'),
                harness.getColumnBoxes(),
            ]);

            expect(brand.left).toBe(120);
            expect(groups.left + groups.width).toBeCloseTo(width - 120);
            expect(groups.top).toBe(brand.top);
            for (const [index, column] of columns.entries()) {
                const previous = columns[index - 1];

                expect(column.top).toBe(brand.top);
                if (previous) {
                    expect(column.left - (previous.left + previous.width)).toBeCloseTo(48);
                }
            }
        });

        it('should put the legal text, at most 720 px wide, beside the Theme picker at the end', async () => {
            const { harness } = await setupTest();
            const [width, legal, picker] = await Promise.all([
                harness.getWidth(),
                harness.getBox('legal'),
                harness.getBox('themePicker'),
            ]);

            expect(legal.left).toBe(120);
            expect(legal.width).toBe(720);
            expect(picker.top).toBe(legal.top);
            expect(picker.left + picker.width).toBeCloseTo(width - 120);
            expect(picker.height).toBe(44);
        });
    });

    // Above 1440 px, the parts join the page column of Section, 1200 px wide and centered.
    describe('on screens wider than 1440 px', () => {
        const { innerWidth, innerHeight } = window;

        beforeEach(async () => {
            await page.viewport(1920, 900);
        });

        afterEach(async () => {
            await page.viewport(innerWidth, innerHeight);
        });

        it('should keep its padding, and put its parts and the divider line in the 1200 px page column', async () => {
            const { harness } = await setupTest();
            const [width, look, brand, groups, bottom, picker] = await Promise.all([
                harness.getWidth(),
                harness.getLook(),
                harness.getBox('brand'),
                harness.getBox('groups'),
                harness.getBox('bottom'),
                harness.getBox('themePicker'),
            ]);
            const start = (width - 1200) / 2;

            expect(start).toBeGreaterThan(120);
            expect(look.padding).toBe('48px 120px');
            expect(brand.left).toBe(start);
            expect(groups.left + groups.width).toBeCloseTo(start + 1200);
            expect(bottom.left).toBe(start);
            expect(bottom.width).toBe(1200);
            expect(picker.left + picker.width).toBeCloseTo(start + 1200);
        });
    });
});
