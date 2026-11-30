import { BrowserPlatformLocation, PlatformLocation } from '@angular/common';
import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { setupTestEnvironment } from '@critsource/ui-web/testing';
import { page } from 'vitest/browser';
import { NotFoundPage } from './not-found.page';
import { type NotFoundPageButtonBox, NotFoundPageHarness } from '../../testing';

describe('NotFoundPage', () => {
    const originalUrl = window.location.href;

    afterEach(() => {
        history.replaceState(null, '', originalUrl);
    });

    @Component({
        template: `<dma-not-found-page />`,
        imports: [NotFoundPage],
    })
    class TestComponent {}

    async function setupTest() {
        const { harness } = await setupTestEnvironment({
            host: TestComponent,
            harness: NotFoundPageHarness,
            providers: [provideRouter([])],
        });

        return { harness };
    }

    /** The boxes of the home and report buttons, in that order. */
    async function getButtonBoxes(
        harness: NotFoundPageHarness,
    ): Promise<[NotFoundPageButtonBox, NotFoundPageButtonBox]> {
        const boxes = await harness.getButtonBoxes();

        expect(boxes).toHaveLength(2);
        return boxes as [NotFoundPageButtonBox, NotFoundPageButtonBox];
    }

    const { innerWidth, innerHeight } = window;

    afterEach(async () => {
        await page.viewport(innerWidth, innerHeight);
    });

    it('should render its heading', async () => {
        const { harness } = await setupTest();

        expect(await harness.headingContents()).toEqual('This page isn’t on the map');
    });

    it('should name the error and tell the reader what to do', async () => {
        const { harness } = await setupTest();

        expect(await harness.eyebrowContents()).toEqual('Error 404');
        expect(await harness.introContents()).toEqual(
            'The link may be broken, or the page may have moved. Check the address, or start again from the home page.',
        );
    });

    it('should show a fixed failed roll that assistive technology skips', async () => {
        const { harness } = await setupTest();

        expect(await harness.rollContents()).toEqual('/roll 1d20 → 1, critical miss');
        expect(await harness.isRollHidden()).toBe(true);
    });

    it('should offer the home page first and a broken link report second', async () => {
        const { harness } = await setupTest();

        const buttons = await harness.getButtons();

        expect(await Promise.all(buttons.map(async (button) => await button.getText()))).toEqual([
            'Go to the home page',
            'Report a broken link (opens GitHub)',
        ]);
        expect(await Promise.all(buttons.map(async (button) => (await button.getIcons()).length))).toEqual([0, 1]);
    });

    it('should link the first action to the home page', async () => {
        await setupTest();

        await expect
            .element(page.getByRole('link', { name: 'Go to the home page', exact: true }))
            .toHaveAttribute('href', '/');
    });

    /** The Bug form that the broken link report opens, as its address and the fields that the link fills in. */
    function readReport() {
        const link = page.getByRole('link', { name: 'Report a broken link (opens GitHub)', exact: true });
        const url = new URL(link.element().getAttribute('href') ?? '');

        return {
            form: url.origin + url.pathname,
            template: url.searchParams.get('template'),
            title: url.searchParams.get('title'),
            description: url.searchParams.get('description'),
        };
    }

    /** The title and description that the report fills in for the missing URL at `path`. */
    function reportOf(path: string) {
        const missingUrl = `${window.location.origin}${path}`;

        return {
            title: `${missingUrl} opens the Not found page`,
            description: `The link ${missingUrl} opens the Not found page.\n\nI found the link on: `,
        };
    }

    it('should open the Bug form with the missing URL in its title and description', async () => {
        history.replaceState(null, '', '/does-not-exist');
        await setupTest();

        await expect.poll(readReport).toEqual({
            form: 'https://github.com/critsource/critsource/issues/new',
            template: '1-bug.yml',
            ...reportOf('/does-not-exist'),
        });
    });

    it('should leave the query and the fragment out of the missing URL', async () => {
        history.replaceState(null, '', '/does-not-exist?token=secret#top');
        await setupTest();

        await expect.poll(readReport).toMatchObject(reportOf('/does-not-exist'));
    });

    it('should follow the router from one unknown path to another on the same page', async () => {
        // The testing module gives the router a fake location, so the test gives it the address of the browser.
        setupTestEnvironment({
            providers: [
                provideRouter([{ path: '**', component: NotFoundPage }]),
                { provide: PlatformLocation, useClass: BrowserPlatformLocation },
            ],
        });
        const routerHarness = await RouterTestingHarness.create();

        const first = await routerHarness.navigateByUrl('/first-path', NotFoundPage);
        await expect.poll(readReport).toMatchObject(reportOf('/first-path'));

        const second = await routerHarness.navigateByUrl('/second-path', NotFoundPage);
        expect(second).toBe(first);
        await expect.poll(readReport).toMatchObject(reportOf('/second-path'));
    });

    it('should suggest Features, Roadmap, and FAQ in a navigation named Suggestions', async () => {
        const { harness } = await setupTest();

        expect(await harness.suggestionsLabelContents()).toEqual('Or try one of these');
        await expect.element(page.getByRole('navigation', { name: 'Suggestions', exact: true })).toBeInTheDocument();

        const links = await harness.getSuggestionLinks();

        expect(await Promise.all(links.map(async (link) => await link.getText()))).toEqual([
            'Features',
            'Roadmap',
            'FAQ',
        ]);
        expect(await Promise.all(links.map(async (link) => await link.hasArrow()))).toEqual([true, true, true]);
    });

    it('should link the suggestions to the landing sections and the roadmap', async () => {
        await setupTest();

        const nav = page.getByRole('navigation', { name: 'Suggestions', exact: true });

        await expect
            .element(nav.getByRole('link', { name: 'Features', exact: true }))
            .toHaveAttribute('href', '/#features');
        await expect
            .element(nav.getByRole('link', { name: 'Roadmap', exact: true }))
            .toHaveAttribute('href', 'https://github.com/critsource/critsource/blob/main/ROADMAP.md');
        await expect.element(nav.getByRole('link', { name: 'FAQ', exact: true })).toHaveAttribute('href', '/#faq');
    });

    it('should stack the actions 12 px apart at full width on narrow screens, the home page first', async () => {
        await page.viewport(390, 844);
        const { harness } = await setupTest();

        const [width, [home, report]] = await Promise.all([harness.getMessageWidth(), getButtonBoxes(harness)]);

        expect(home).toMatchObject({ top: 0, left: 0, width });
        expect(report).toMatchObject({ left: 0, width });
        expect(report.top - (home.top + home.height)).toBeCloseTo(12);
    });

    it('should set the actions side by side 12 px apart on wide screens, the home page first', async () => {
        await page.viewport(1440, 900);
        const { harness } = await setupTest();

        const [home, report] = await getButtonBoxes(harness);

        expect(report.top).toBe(home.top);
        expect(report.left - (home.left + home.width)).toBeCloseTo(12);
    });

    it('should keep the Message block within the measure on wide screens', async () => {
        await page.viewport(1440, 900);
        const { harness } = await setupTest();

        expect(await harness.getMessageWidth()).toBe(720);
    });
});
