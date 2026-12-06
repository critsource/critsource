import { APP_BASE_HREF, Location, PlatformLocation } from '@angular/common';
import { MOCK_PLATFORM_LOCATION_CONFIG, MockPlatformLocation } from '@angular/common/testing';
import { Component, signal, type Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { page, userEvent } from 'vitest/browser';
import { OnThisPageLinkComponent } from './on-this-page-link.component';
import { OnThisPageComponent } from './on-this-page.component';
import {
    OnThisPageHarness,
    OnThisPageLinkHarness,
    type OnThisPageLinkLook,
    readColorToken,
    setupTestEnvironment,
} from '@critsource/ui-web/testing';

const TRANSPARENT = 'rgba(0, 0, 0, 0)';

/** Starts the page at `/privacy`, in a history of its own that the test can move through without leaving the runner. */
const locationProviders = [
    { provide: APP_BASE_HREF, useValue: '/' },
    { provide: PlatformLocation, useClass: MockPlatformLocation },
    { provide: MOCK_PLATFORM_LOCATION_CONFIG, useValue: { startUrl: 'http://localhost/privacy' } },
];

/**
 * The width of `.container`, the 240 px column of Penpot, so the width test can tell filling it from fitting the label.
 * Angular reads `styles` while it compiles, so they repeat the value rather than interpolate it.
 */
const CONTAINER_WIDTH = 240;

/** The height of a label on one line: the 14 px of `typography.body-sm` at a line height of 1.5. */
const LABEL_HEIGHT = 21;

/**
 * How the link looks in each state, as Penpot draws it, in the colors of the theme the test runs in. Focus keeps the
 * look of the state it adds to, and Penpot draws no hovered current link, which keeps the accent color.
 */
function readLooks(): Record<'default' | 'hover' | 'current', OnThisPageLinkLook> {
    return {
        default: { background: TRANSPARENT, color: readColorToken('--color-foreground-muted'), fontWeight: '400' },
        hover: { background: TRANSPARENT, color: readColorToken('--color-foreground-default'), fontWeight: '400' },
        current: { background: TRANSPARENT, color: readColorToken('--color-accent-text'), fontWeight: '400' },
    };
}

describe('OnThisPageLinkComponent', () => {
    @Component({
        template: `
            <div class="container">
                <a dma-on-this-page-link [attr.aria-current]="current() ? 'location' : null" href="#your-rights">
                    Your rights
                </a>
            </div>
        `,
        styles: `
            .container {
                width: 240px;
                padding: 1rem;
            }
        `,
        imports: [OnThisPageLinkComponent],
    })
    class TestComponent {
        public readonly current = signal(false);
    }

    /** The address of the page comes from a mock, so the test can read it without the address of the test runner. */
    async function setupTest(current = false) {
        const { fixture, harness } = await setupTestEnvironment({
            host: TestComponent,
            harness: OnThisPageLinkHarness,
            providers: locationProviders,
        });

        fixture.componentInstance.current.set(current);
        TestBed.tick();

        return { harness, link: page.getByRole('link', { name: 'Your rights', exact: true }) };
    }

    /** Expects the 2 px indicator with rounded ends at the start of the link, as tall as its label, in `token`. */
    async function expectIndicator(harness: OnThisPageLinkHarness, token: `--color-${string}`) {
        expect(await harness.getIndicator()).toEqual({
            color: readColorToken(token),
            borderRadius: '1px',
            left: 0,
            top: 8,
            width: 2,
            height: LABEL_HEIGHT,
        });
    }

    it('should be a link to its section on the page, named by its label alone', async () => {
        const { harness, link } = await setupTest();

        await expect.element(link).toHaveAttribute('href', '/privacy#your-rights');
        expect(await harness.getText()).toBe('Your rights');
    });

    it('should draw its default look and the indicator in the divider color', async () => {
        const { harness } = await setupTest();

        expect(await harness.getLook()).toEqual(readLooks().default);
        await expectIndicator(harness, '--color-border-divider');
    });

    it('should pad its label, with rounded corners, as Penpot draws it', async () => {
        const { harness } = await setupTest();

        expect(await harness.getBox()).toEqual({
            height: 8 + LABEL_HEIGHT + 8,
            padding: '8px 16px',
            borderRadius: '8px',
        });
    });

    it('should fill its container', async () => {
        const { harness } = await setupTest();

        expect((await harness.getSize()).width).toBe(CONTAINER_WIDTH);
    });

    it('should keep the indicator as tall as a label that wraps', async () => {
        const { harness } = await setupTest();

        document.querySelector<HTMLElement>('.container')?.style.setProperty('width', '80px');
        const { height } = await harness.getSize();

        expect(height).toBe(8 + 2 * LABEL_HEIGHT + 8);
        expect((await harness.getIndicator()).height).toBe(2 * LABEL_HEIGHT);
    });

    it('should turn its label to the default color on hover, and keep the indicator', async () => {
        const { harness, link } = await setupTest();

        await userEvent.hover(link);
        const look = await harness.getLook();
        const indicator = await harness.getIndicator();
        await userEvent.unhover(link);

        expect(look).toEqual(readLooks().hover);
        expect(indicator.color).toBe(readColorToken('--color-border-divider'));
    });

    it('should draw no focus ring until it has focus', async () => {
        const { harness } = await setupTest();

        expect((await harness.getFocusRing()).style).toBe('none');
    });

    it('should draw the focus ring outside itself on keyboard focus, and keep its default look', async () => {
        const { harness, link } = await setupTest();

        await userEvent.tab();

        await expect.element(link).toHaveFocus();
        expect(await harness.getFocusRing()).toEqual({
            style: 'solid',
            color: readColorToken('--color-focus-ring'),
            width: '2px',
            offset: '2px',
        });
        expect(await harness.getLook()).toEqual(readLooks().default);
    });

    it('should mark no section by default', async () => {
        const { harness, link } = await setupTest();

        await expect.element(link).not.toHaveAttribute('aria-current');
        expect(await harness.isCurrent()).toBe(false);
    });

    describe('for the section in view', () => {
        it('should mark the section in view to assistive technology', async () => {
            const { harness, link } = await setupTest(true);

            await expect.element(link).toHaveAttribute('aria-current', 'location');
            expect(await harness.isCurrent()).toBe(true);
        });

        it('should draw its label and the indicator in the accent color', async () => {
            const { harness } = await setupTest(true);

            expect(await harness.getLook()).toEqual(readLooks().current);
            await expectIndicator(harness, '--color-accent-text');
        });

        it('should keep its current look on hover', async () => {
            const { harness, link } = await setupTest(true);

            await userEvent.hover(link);
            const look = await harness.getLook();
            const indicator = await harness.getIndicator();
            await userEvent.unhover(link);

            expect(look).toEqual(readLooks().current);
            expect(indicator.color).toBe(readColorToken('--color-accent-text'));
        });

        it('should keep its current look on keyboard focus', async () => {
            const { harness } = await setupTest(true);

            await userEvent.tab();

            expect((await harness.getFocusRing()).style).toBe('solid');
            expect(await harness.getLook()).toEqual(readLooks().current);
            await expectIndicator(harness, '--color-accent-text');
        });
    });

    /**
     * Links to the sections of a long article on `/privacy`. The article is taller than the viewport, so a heading
     * starts out of view. The address of the page comes from a mock, so the test can read it without changing the address
     * of the test runner.
     */
    describe('when clicked', () => {
        @Component({
            template: `
                <a dma-on-this-page-link href="#your-rights">Your rights</a>
                <a dma-on-this-page-link href="#cookies">Cookies</a>
                <a dma-on-this-page-link href="/rules">Rules</a>
                <p class="part">Introduction</p>
                <h2 id="your-rights" [attr.tabindex]="headingTabIndex()">Your rights</h2>
                <p class="part">Your rights</p>
            `,
            styles: `
                .part {
                    height: 2000px;
                }
            `,
            imports: [OnThisPageLinkComponent],
        })
        class ArticleTestComponent {
            public readonly headingTabIndex = signal<number | null>(null);
        }

        afterEach(() => {
            vi.restoreAllMocks();
        });

        async function setupArticle(headingTabIndex: number | null = null) {
            const { fixture } = await setupTestEnvironment({
                host: ArticleTestComponent,
                harness: OnThisPageLinkHarness,
                providers: locationProviders,
            });

            fixture.componentInstance.headingTabIndex.set(headingTabIndex);
            TestBed.tick();

            return {
                location: TestBed.inject(Location),
                heading: page.getByRole('heading', { name: 'Your rights', exact: true }),
            };
        }

        /** Clicks the link named `name` as `init` describes, and reports whether it let the browser follow the link. */
        function clickAndCheckFollowed(name: string, init: MouseEventInit = {}): boolean {
            const link = page.getByRole('link', { name, exact: true }).element() as HTMLAnchorElement;
            let followed = false;

            // Listens on the document, so it runs after the listener of the link, and stops the navigation itself.
            document.addEventListener(
                'click',
                (event) => {
                    followed = !event.defaultPrevented;
                    event.preventDefault();
                },
                { once: true },
            );
            link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...init }));

            return followed;
        }

        it('should scroll its heading to the top of the viewport, rather than follow the link', async () => {
            const { heading } = await setupArticle();
            expect((heading.element() as HTMLElement).getBoundingClientRect().top).toBeGreaterThan(window.innerHeight);

            expect(clickAndCheckFollowed('Your rights')).toBe(false);
            expect((heading.element() as HTMLElement).getBoundingClientRect().top).toBeCloseTo(0, 0);
        });

        it('should add the hash to the path of the page', async () => {
            const { location } = await setupArticle();

            clickAndCheckFollowed('Your rights');

            expect(location.path(true)).toBe('/privacy#your-rights');
        });

        it('should add the hash before it scrolls, so the entry it leaves keeps where the reader was', async () => {
            const { location } = await setupArticle();
            const scrollYBeforeClick = window.scrollY;
            let scrollYOnPush = Number.NaN;
            vi.spyOn(location, 'go').mockImplementation(() => {
                scrollYOnPush = window.scrollY;
            });

            clickAndCheckFollowed('Your rights');

            expect(window.scrollY).not.toBe(scrollYBeforeClick);
            expect(scrollYOnPush).toBe(scrollYBeforeClick);
        });

        it('should add no entry to the history when the page already shows the hash', async () => {
            const { location } = await setupArticle();
            const go = vi.spyOn(location, 'go');

            clickAndCheckFollowed('Your rights');
            clickAndCheckFollowed('Your rights');

            expect(go).toHaveBeenCalledOnce();
        });

        it('should move focus to its heading, which stays focusable and marked until it loses focus', async () => {
            const { heading } = await setupArticle();

            clickAndCheckFollowed('Your rights');

            await expect.element(heading).toHaveFocus();
            await expect.element(heading).toHaveAttribute('tabindex', '-1');
            await expect.element(heading).toHaveAttribute('data-dma-on-this-page-target');

            (heading.element() as HTMLElement).blur();

            await expect.element(heading).not.toHaveAttribute('tabindex');
            await expect.element(heading).not.toHaveAttribute('data-dma-on-this-page-target');
        });

        it('should keep the tabindex that its heading already has, and leave the heading unmarked', async () => {
            const { heading } = await setupArticle(0);

            clickAndCheckFollowed('Your rights');
            await expect.element(heading).toHaveFocus();
            await expect.element(heading).not.toHaveAttribute('data-dma-on-this-page-target');
            (heading.element() as HTMLElement).blur();

            await expect.element(heading).toHaveAttribute('tabindex', '0');
        });

        it('should follow the link when no element has the id it names', async () => {
            const { location } = await setupArticle();

            expect(clickAndCheckFollowed('Cookies')).toBe(true);
            expect(location.path(true)).toBe('/privacy');
        });

        it.each([
            { name: 'Ctrl', init: { ctrlKey: true } },
            { name: 'Meta', init: { metaKey: true } },
            { name: 'Shift', init: { shiftKey: true } },
            { name: 'Alt', init: { altKey: true } },
            { name: 'the middle button', init: { button: 1 } },
        ])('should leave a click with $name to the browser', async ({ init }) => {
            const { heading, location } = await setupArticle();

            expect(clickAndCheckFollowed('Your rights', init)).toBe(true);
            expect(location.path(true)).toBe('/privacy');
            await expect.element(heading).not.toHaveFocus();
        });

        it('should follow a link to another page', async () => {
            await setupArticle();

            await expect
                .element(page.getByRole('link', { name: 'Rules', exact: true }))
                .toHaveAttribute('href', '/rules');
            expect(clickAndCheckFollowed('Rules')).toBe(true);
        });
    });
});

describe('OnThisPageComponent', () => {
    @Component({
        template: `
            <div class="container">
                <nav dma-on-this-page>
                    <li><a dma-on-this-page-link href="#who-is-responsible">Who is responsible</a></li>
                    <li><a dma-on-this-page-link href="#what-we-process">What we process</a></li>
                    <li><a dma-on-this-page-link href="#your-rights">Your rights</a></li>
                </nav>
            </div>
        `,
        styles: `
            .container {
                width: 300px;
            }
        `,
        imports: [OnThisPageComponent, OnThisPageLinkComponent],
    })
    class TestComponent {}

    /** Two navs on one page, such as one for each of two articles side by side. */
    @Component({
        template: `
            <nav dma-on-this-page>
                <li><a dma-on-this-page-link href="#your-rights">Your rights</a></li>
            </nav>
            <nav dma-on-this-page>
                <li><a dma-on-this-page-link href="#scope">Scope</a></li>
            </nav>
        `,
        imports: [OnThisPageComponent, OnThisPageLinkComponent],
    })
    class TwoNavsTestComponent {}

    /**
     * A page that scrolls, with the nav in a 240 px column beside a long article, as the Privacy page places it. The
     * page scrolls within itself, so the test scrolls it without scrolling the test runner.
     */
    @Component({
        template: `
            <div class="page">
                <div class="columns">
                    <nav dma-on-this-page>
                        <li><a dma-on-this-page-link href="#your-rights">Your rights</a></li>
                    </nav>
                    <article class="article"></article>
                </div>
            </div>
        `,
        styles: `
            .page {
                height: 400px;
                overflow: auto;
            }

            .columns {
                display: grid;
                grid-template-columns: 240px 1fr;
            }

            .article {
                height: 2000px;
            }
        `,
        imports: [OnThisPageComponent, OnThisPageLinkComponent],
    })
    class ScrollingPageTestComponent {}

    async function setupTest(host: Type<unknown> = TestComponent) {
        const { harness } = await setupTestEnvironment({ host, harness: OnThisPageHarness });

        return { harness, summary: page.getByText('On this page', { exact: true }).nth(1) };
    }

    /** The links of `TestComponent`, which a locator finds whether or not they show. */
    function findLinks() {
        return ['Who is responsible', 'What we process', 'Your rights'].map((name) =>
            page.getByText(name, { exact: true }),
        );
    }

    it('should be a navigation named by its title', async () => {
        const { harness } = await setupTest();

        await expect.element(page.getByRole('navigation', { name: 'On this page', exact: true })).toBeInTheDocument();
        expect(await harness.getTitleText()).toBe('On this page');
    });

    it('should give the title of each nav an id of its own', async () => {
        await setupTest(TwoNavsTestComponent);
        const navs = page.getByRole('navigation', { name: 'On this page', exact: true });
        const [first, second] = navs.elements().map((nav) => nav.getAttribute('aria-labelledby'));

        expect(navs.elements()).toHaveLength(2);
        expect(first).not.toBe(second);
    });

    it('should project the links in their order', async () => {
        const { harness } = await setupTest();
        const links = await harness.getLinks();

        expect(await Promise.all(links.map((link) => link.getText()))).toEqual([
            'Who is responsible',
            'What we process',
            'Your rights',
        ]);
    });

    // The width of the Mobile variant in Penpot, below the desktop breakpoint.
    describe('with the Mobile layout', () => {
        const { innerWidth, innerHeight } = window;

        beforeEach(async () => {
            await page.viewport(375, 812);
        });

        afterEach(async () => {
            await page.viewport(innerWidth, innerHeight);
        });

        it('should hide its links in a closed Disclosure, whose summary shows the title', async () => {
            const { harness, summary } = await setupTest();
            const disclosure = await harness.getDisclosure();

            expect(await harness.isShown('title')).toBe(false);
            expect(await harness.isShown('summary')).toBe(true);
            expect(await disclosure.getSummaryText()).toBe('On this page');
            expect(await disclosure.isOpen()).toBe(false);
            expect(await disclosure.getIcon()).toBe('plus');
            await expect.element(summary).toBeVisible();
            for (const link of findLinks()) {
                await expect.element(link).not.toBeVisible();
            }
        });

        it('should show its links when the summary is clicked, and hide them on the next click', async () => {
            const { harness, summary } = await setupTest();
            const disclosure = await harness.getDisclosure();

            await userEvent.click(summary);
            expect(await disclosure.isOpen()).toBe(true);
            expect(await disclosure.getIcon()).toBe('minus');
            for (const link of findLinks()) {
                await expect.element(link).toBeVisible();
            }

            await userEvent.click(summary);
            expect(await disclosure.isOpen()).toBe(false);
            for (const link of findLinks()) {
                await expect.element(link).not.toBeVisible();
            }
        });

        it('should render the links of the open panel as a list, one link per item', async () => {
            const { summary } = await setupTest();

            await userEvent.click(summary);
            const list = page.getByRole('navigation').getByRole('list');

            expect(list.getByRole('listitem').elements()).toHaveLength(3);
            expect(list.getByRole('link').elements()).toHaveLength(3);
            await expect.element(list.getByRole('listitem').nth(1)).toHaveTextContent('What we process');
        });

        it('should fill its container as Penpot draws the Disclosure, with the links in its panel', async () => {
            const { harness, summary } = await setupTest();
            const disclosure = await harness.getDisclosure();

            expect(await disclosure.getSize()).toEqual({ width: 300, height: 4 + 48 + 4 });
            expect(await disclosure.getDivider()).toEqual({
                style: 'solid',
                color: readColorToken('--color-border-divider'),
                width: '1px',
            });

            await userEvent.click(summary);
            const [{ height }, list, links] = await Promise.all([
                disclosure.getSize(),
                harness.getListBox(),
                harness.getLinks(),
            ]);

            expect(list.top).toBe(4 + 48 + 4);
            expect(height).toBe(list.bottom + 16 + 4);
            for (const link of links) {
                expect((await link.getSize()).width).toBe(300 - 2 * 16);
            }
        });

        it('should stay in the flow of the page', async () => {
            const { harness } = await setupTest();

            expect((await harness.getStickiness()).position).toBe('static');
        });

        it('should reach the summary from the keyboard, and the links once the panel is open', async () => {
            await setupTest();
            const [first] = findLinks();
            const summary = document.querySelector('summary');

            await userEvent.tab();
            expect(document.activeElement).toBe(summary);
            await userEvent.tab();
            expect(document.activeElement).not.toBe(first?.element());

            await userEvent.tab({ shift: true });
            expect(document.activeElement).toBe(summary);
            await userEvent.keyboard('{Enter}');
            await userEvent.tab();
            expect(document.activeElement).toBe(first?.element());
        });
    });

    // The width of the Desktop variant in Penpot, from the desktop breakpoint up.
    describe('with the Desktop layout', () => {
        const { innerWidth, innerHeight } = window;

        beforeEach(async () => {
            await page.viewport(1280, 800);
        });

        afterEach(async () => {
            await page.viewport(innerWidth, innerHeight);
        });

        it('should show its title over the links, with no summary and no box of the Disclosure', async () => {
            const { harness } = await setupTest();
            const disclosure = await harness.getDisclosure();

            expect(await harness.isShown('title')).toBe(true);
            expect(await harness.isShown('summary')).toBe(false);
            expect(await disclosure.isOpen()).toBe(false);
            expect((await disclosure.getDivider()).style).toBe('none');
            for (const link of findLinks()) {
                await expect.element(link).toBeVisible();
            }
        });

        it('should render the links as a list, one link per item', async () => {
            await setupTest();
            const list = page.getByRole('navigation').getByRole('list');

            expect(list.getByRole('listitem').elements()).toHaveLength(3);
            expect(list.getByRole('link').elements()).toHaveLength(3);
            await expect.element(list.getByRole('listitem').nth(1)).toHaveTextContent('What we process');
        });

        it('should draw the title in the caps typography', async () => {
            const { harness } = await setupTest();

            expect(await harness.getTitleLook()).toEqual({
                color: readColorToken('--color-foreground-default'),
                fontWeight: '600',
                textTransform: 'uppercase',
            });
        });

        it('should space the list 12 px below the title, and stack the links with no gap', async () => {
            const { harness } = await setupTest();
            const [title, list, items] = await Promise.all([
                harness.getTitleBox(),
                harness.getListBox(),
                harness.getItemBoxes(),
            ]);
            const gaps = items.slice(1).map((item, index) => item.top - (items[index]?.bottom ?? Number.NaN));

            expect(title.top).toBe(0);
            expect(list.top - title.bottom).toBeCloseTo(12);
            expect(items[0]?.top).toBeCloseTo(list.top);
            expect(gaps).toEqual([0, 0]);
        });

        it('should fill its container, and stretch its links to its width', async () => {
            const { harness } = await setupTest();
            const links = await harness.getLinks();

            expect(await harness.getWidth()).toBe(300);
            for (const link of links) {
                expect((await link.getSize()).width).toBe(300);
            }
        });

        it('should stick 24 px below the top of the page as the article scrolls', async () => {
            const { harness } = await setupTest(ScrollingPageTestComponent);
            const scroller = document.querySelector<HTMLElement>('.page');
            const pageTop = scroller?.getBoundingClientRect().top ?? Number.NaN;

            expect(await harness.getStickiness()).toEqual({ position: 'sticky', top: '24px' });

            scroller?.scrollTo({ top: 600 });

            expect((await harness.getTop()) - pageTop).toBeCloseTo(24);
        });

        it('should move the keyboard focus from link to link, past the hidden summary', async () => {
            await setupTest();
            const [first, second] = findLinks();

            await userEvent.tab();
            expect(document.activeElement).toBe(first?.element());
            await userEvent.tab();
            expect(document.activeElement).toBe(second?.element());
        });
    });

    /**
     * A long article beside the nav, which scrolls the document as the pages of the app do. Each part of the article is
     * taller than the viewport, so the test can place a heading anywhere in it. Cookies has no heading.
     */
    @Component({
        template: `
            <nav dma-on-this-page>
                <li><a dma-on-this-page-link href="#who-is-responsible">Who is responsible</a></li>
                <li><a dma-on-this-page-link href="#what-we-process">What we process</a></li>
                <li><a dma-on-this-page-link href="#cookies">Cookies</a></li>
                <li><a dma-on-this-page-link href="#your-rights">Your rights</a></li>
            </nav>
            <article>
                <p class="part">Introduction</p>
                <h2 id="who-is-responsible">Who is responsible</h2>
                <p class="part">Who is responsible</p>
                <h2 id="what-we-process">What we process</h2>
                <p class="part">What we process</p>
                <h2 id="your-rights">Your rights</h2>
                <p class="part">Your rights</p>
            </article>
        `,
        styles: `
            .part {
                height: 2000px;
            }
        `,
        imports: [OnThisPageComponent, OnThisPageLinkComponent],
    })
    class ArticleTestComponent {}

    /**
     * An article whose last sections are short: Your rights, Changes to this statement, and Contact. At the end of the
     * page, the headings of the first two sit in the top third of the viewport, the heading of Contact sits below it,
     * and the page can't scroll further.
     */
    @Component({
        template: `
            <nav dma-on-this-page>
                <li><a dma-on-this-page-link href="#who-is-responsible">Who is responsible</a></li>
                <li><a dma-on-this-page-link href="#your-rights">Your rights</a></li>
                <li><a dma-on-this-page-link href="#changes">Changes to this statement</a></li>
                <li><a dma-on-this-page-link href="#contact">Contact</a></li>
            </nav>
            <article>
                <p class="part">Introduction</p>
                <h2 id="who-is-responsible">Who is responsible</h2>
                <p class="part">Who is responsible</p>
                <h2 id="your-rights">Your rights</h2>
                <p class="short">Your rights</p>
                <h2 id="changes">Changes to this statement</h2>
                <p class="changes">Changes to this statement</p>
                <h2 id="contact">Contact</h2>
                <p class="contact">Contact</p>
            </article>
        `,
        styles: `
            h2,
            p {
                margin: 0;
            }

            h2 {
                height: 40px;
            }

            .part {
                height: 2000px;
            }

            .short {
                height: 50px;
            }

            .changes {
                height: 35vh;
            }

            .contact {
                height: calc(40vh - 40px);
            }
        `,
        imports: [OnThisPageComponent, OnThisPageLinkComponent],
    })
    class ShortSectionsTestComponent {}

    // The nav marks the links in either layout, and on Mobile while the panel is closed.
    describe.each([
        ['Mobile', 375, 812],
        ['Desktop', 1280, 800],
    ])('as the reader scrolls, with the %s layout', (_, width, height) => {
        const { innerWidth, innerHeight } = window;

        beforeEach(async () => {
            await page.viewport(width, height);
        });

        afterEach(async () => {
            vi.restoreAllMocks();
            vi.unstubAllGlobals();
            await page.viewport(innerWidth, innerHeight);
        });

        /** Scrolls the document so the top of the heading of `id` sits `offset` pixels below the top of the viewport. */
        async function placeHeading(id: string, offset: number) {
            const heading = document.getElementById(id);
            const top = (heading?.getBoundingClientRect().top ?? Number.NaN) + window.scrollY - offset;

            window.scrollTo({ top, behavior: 'instant' });
            await nextFrames();
        }

        /** Waits until the browser has rendered twice and delivered what the observers noticed. */
        async function nextFrames() {
            await new Promise<void>((resolve) => {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        setTimeout(resolve);
                    });
                });
            });
        }

        async function setupArticle() {
            const { fixture, harness } = await setupTestEnvironment({
                host: ArticleTestComponent,
                harness: OnThisPageHarness,
            });

            await nextFrames();

            return { fixture, harness };
        }

        it('should mark the first section before the reader reaches its heading', async () => {
            const { harness } = await setupArticle();

            expect(await harness.getCurrentLinkTexts()).toEqual(['Who is responsible']);
            await expect
                .element(page.getByRole('navigation').getByText('Who is responsible', { exact: true }))
                .toHaveAttribute('aria-current', 'location');
        });

        it('should mark a section once its heading reaches the top third of the viewport', async () => {
            const { harness } = await setupArticle();

            await placeHeading('what-we-process', window.innerHeight / 2);
            expect(await harness.getCurrentLinkTexts()).toEqual(['Who is responsible']);

            await placeHeading('what-we-process', window.innerHeight / 4);
            expect(await harness.getCurrentLinkTexts()).toEqual(['What we process']);
        });

        it('should keep the section marked while the reader reads the rest of it', async () => {
            const { harness } = await setupArticle();

            await placeHeading('what-we-process', -1000);

            expect(await harness.getCurrentLinkTexts()).toEqual(['What we process']);
        });

        it('should mark the section the page jumps to, in either direction', async () => {
            const { harness } = await setupArticle();

            await placeHeading('your-rights', -1000);
            expect(await harness.getCurrentLinkTexts()).toEqual(['Your rights']);

            await placeHeading('who-is-responsible', -1000);
            expect(await harness.getCurrentLinkTexts()).toEqual(['Who is responsible']);

            await placeHeading('who-is-responsible', window.innerHeight / 2);
            expect(await harness.getCurrentLinkTexts()).toEqual(['Who is responsible']);
        });

        it('should never mark a link whose heading is missing from the page', async () => {
            const { harness } = await setupArticle();

            await placeHeading('what-we-process', -1000);
            expect(await harness.getCurrentLinkTexts()).toEqual(['What we process']);

            await placeHeading('your-rights', 0);
            expect(await harness.getCurrentLinkTexts()).toEqual(['Your rights']);
            await expect
                .element(page.getByRole('navigation').getByText('Cookies', { exact: true }))
                .not.toHaveAttribute('aria-current');
        });

        it('should stop watching the headings once the nav is destroyed', async () => {
            const disconnect = vi.spyOn(IntersectionObserver.prototype, 'disconnect');
            const { fixture } = await setupArticle();

            fixture.destroy();

            // One observer watches the reached headings, and one the headings in the viewport.
            expect(disconnect).toHaveBeenCalledTimes(2);
        });

        it('should stop watching for the end of the page once the nav is destroyed', async () => {
            const { fixture } = await setupArticle();
            const observe = vi.spyOn(IntersectionObserver.prototype, 'observe');

            fixture.destroy();
            window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
            document.dispatchEvent(new Event('scroll'));

            expect(observe).not.toHaveBeenCalled();
        });

        it('should render on the server with no link marked, and watch no heading', async () => {
            vi.stubGlobal('ngServerMode', true);
            const observe = vi.spyOn(IntersectionObserver.prototype, 'observe');
            const { harness } = await setupArticle();

            expect(await harness.getLinks()).toHaveLength(4);
            expect(await harness.getCurrentLinkTexts()).toEqual([]);
            expect(observe).not.toHaveBeenCalled();
        });

        describe('after the reader follows a link to a short section', () => {
            async function setupShortSections() {
                const { fixture, harness } = await setupTestEnvironment({
                    host: ShortSectionsTestComponent,
                    harness: OnThisPageHarness,
                    providers: locationProviders,
                });

                await nextFrames();

                return { fixture, harness, location: TestBed.inject(Location) };
            }

            /** The link of the nav to the heading of `id`, which a closed panel on Mobile hides. */
            function linkTo(id: string): HTMLAnchorElement {
                const link = document.querySelector<HTMLAnchorElement>(`a[dma-on-this-page-link][href$="#${id}"]`);

                if (!link) {
                    throw new Error(`No link to #${id}`);
                }
                return link;
            }

            /** Follows the link to the heading of `id`, as a click on it does, and waits for the observers. */
            async function follow(id: string) {
                linkTo(id).click();
                await nextFrames();
            }

            function topOf(id: string): number {
                return document.getElementById(id)?.getBoundingClientRect().top ?? Number.NaN;
            }

            it('should mark the section followed, though the next heading sits in the top third too', async () => {
                const { harness } = await setupShortSections();

                await follow('your-rights');

                expect(topOf('changes')).toBeLessThan(window.innerHeight / 3);
                expect(await harness.getCurrentLinkTexts()).toEqual(['Your rights']);
            });

            it('should mark the section followed when the page is at its end and can scroll no further', async () => {
                const { harness } = await setupShortSections();
                await follow('your-rights');
                const scrollY = window.scrollY;

                await follow('changes');

                expect(window.scrollY).toBe(scrollY);
                expect(await harness.getCurrentLinkTexts()).toEqual(['Changes to this statement']);

                await follow('your-rights');
                expect(await harness.getCurrentLinkTexts()).toEqual(['Your rights']);
            });

            it('should mark the section followed when the page cannot scroll its heading to the top third', async () => {
                const { harness } = await setupShortSections();
                await follow('your-rights');
                const scrollY = window.scrollY;

                await follow('contact');

                expect(window.scrollY).toBe(scrollY);
                expect(topOf('contact')).toBeGreaterThan(window.innerHeight / 3);
                expect(await harness.getCurrentLinkTexts()).toEqual(['Contact']);
            });

            it('should mark the last reached section when the address links to a heading out of view', async () => {
                const { harness, location } = await setupShortSections();
                await follow('contact');
                const scrollY = window.scrollY;

                location.go('/privacy#who-is-responsible');
                await nextFrames();

                expect(window.scrollY).toBe(scrollY);
                expect(await harness.getCurrentLinkTexts()).toEqual(['Changes to this statement']);
            });

            it('should keep the mark until the observers report a jump that scrolls', async () => {
                const { harness } = await setupShortSections();
                await follow('your-rights');
                const changes = linkTo('changes');

                linkTo('who-is-responsible').click();

                expect(changes.hasAttribute('aria-current')).toBe(false);
                await nextFrames();
                expect(await harness.getCurrentLinkTexts()).toEqual(['Who is responsible']);
            });

            it('should mark the section of the address on Back and Forward', async () => {
                const { harness, location } = await setupShortSections();
                await follow('your-rights');
                await follow('changes');
                expect(await harness.getCurrentLinkTexts()).toEqual(['Changes to this statement']);

                location.back();
                await nextFrames();
                expect(location.path(true)).toBe('/privacy#your-rights');
                expect(await harness.getCurrentLinkTexts()).toEqual(['Your rights']);

                location.forward();
                await nextFrames();
                expect(location.path(true)).toBe('/privacy#changes');
                expect(await harness.getCurrentLinkTexts()).toEqual(['Changes to this statement']);
            });

            it('should mark the last reached section once the address links to no section', async () => {
                const { harness, location } = await setupShortSections();
                await follow('your-rights');
                await follow('changes');
                location.back();
                await nextFrames();
                expect(await harness.getCurrentLinkTexts()).toEqual(['Your rights']);

                location.back();
                await nextFrames();

                expect(location.path(true)).toBe('/privacy');
                expect(await harness.getCurrentLinkTexts()).toEqual(['Changes to this statement']);
            });

            it('should keep the section followed marked while its heading stays in the top third', async () => {
                const { harness } = await setupShortSections();
                await follow('your-rights');

                await placeHeading('your-rights', topOf('your-rights') + 20);

                expect(topOf('changes')).toBeLessThan(window.innerHeight / 3);
                expect(await harness.getCurrentLinkTexts()).toEqual(['Your rights']);
            });

            it('should mark the last reached section once the heading followed leaves the top third', async () => {
                const { harness } = await setupShortSections();
                await follow('your-rights');

                await placeHeading('your-rights', window.innerHeight / 2);

                expect(await harness.getCurrentLinkTexts()).toEqual(['Who is responsible']);
            });

            it('should mark a followed section below the top third only at the end of the page', async () => {
                const { harness } = await setupShortSections();
                await follow('contact');
                const end = topOf('contact');

                // Scrolls so little that no heading enters or leaves the top third or the viewport.
                await placeHeading('contact', end + 20);
                expect(await harness.getCurrentLinkTexts()).toEqual(['Changes to this statement']);

                await placeHeading('contact', end);
                expect(await harness.getCurrentLinkTexts()).toEqual(['Contact']);
            });

            it('should stop following the address once the nav is destroyed', async () => {
                const { fixture, location } = await setupShortSections();
                await follow('your-rights');
                const [yourRights, changes] = [linkTo('your-rights'), linkTo('changes')];

                fixture.destroy();
                location.go('/privacy#changes');
                await nextFrames();

                expect(yourRights.getAttribute('aria-current')).toBe('location');
                expect(changes.hasAttribute('aria-current')).toBe(false);
            });
        });
    });

    // The nav ships the rule that draws the focus ring of the heading a link moves focus to.
    describe('when a link moves focus to its heading', () => {
        const { innerWidth, innerHeight } = window;

        beforeEach(async () => {
            await page.viewport(1280, 800);
        });

        afterEach(async () => {
            await page.viewport(innerWidth, innerHeight);
        });

        /** The outline of the heading named `name`, as the harness of a link reads its focus ring. */
        function getHeadingRing(name: string) {
            const style = getComputedStyle(page.getByRole('heading', { name, exact: true }).element());

            return {
                style: style.outlineStyle,
                color: style.outlineColor,
                width: style.outlineWidth,
                offset: style.outlineOffset,
            };
        }

        it('should draw the focus ring inside the heading after a jump by keyboard', async () => {
            await setupTestEnvironment({ host: ArticleTestComponent, harness: OnThisPageHarness });

            await userEvent.tab();
            await userEvent.tab();
            await userEvent.keyboard('{Enter}');

            await expect.element(page.getByRole('heading', { name: 'What we process' })).toHaveFocus();
            expect(getHeadingRing('What we process')).toEqual({
                style: 'solid',
                color: readColorToken('--color-focus-ring'),
                width: '2px',
                offset: '-2px',
            });
        });

        it('should draw no focus ring on the heading after a click', async () => {
            await setupTestEnvironment({ host: ArticleTestComponent, harness: OnThisPageHarness });

            await userEvent.click(page.getByRole('link', { name: 'What we process' }));

            await expect.element(page.getByRole('heading', { name: 'What we process' })).toHaveFocus();
            expect(getHeadingRing('What we process').style).toBe('none');
        });
    });
});
