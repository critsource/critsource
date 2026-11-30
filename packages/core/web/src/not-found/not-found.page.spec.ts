import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';
import { setupTestEnvironment } from '@critsource/ui-web/testing';
import { page } from 'vitest/browser';
import { NotFoundPage } from './not-found.page';
import { NotFoundPageHarness } from '../../testing';

describe('NotFoundPage', () => {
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

    it('should link the actions to the home page and the empty Bug form', async () => {
        await setupTest();

        await expect
            .element(page.getByRole('link', { name: 'Go to the home page', exact: true }))
            .toHaveAttribute('href', '/');
        await expect
            .element(page.getByRole('link', { name: 'Report a broken link (opens GitHub)', exact: true }))
            .toHaveAttribute('href', 'https://github.com/critsource/critsource/issues/new?template=1-bug.yml');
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
});
