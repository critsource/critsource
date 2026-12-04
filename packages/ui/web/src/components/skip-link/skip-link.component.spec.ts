import { APP_BASE_HREF, Location, PlatformLocation } from '@angular/common';
import { MOCK_PLATFORM_LOCATION_CONFIG, MockPlatformLocation } from '@angular/common/testing';
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { page, userEvent } from 'vitest/browser';
import { SkipLinkComponent } from './skip-link.component';
import { readColorToken, setupTestEnvironment, SkipLinkHarness } from '@critsource/ui-web/testing';

describe('SkipLinkComponent', () => {
    @Component({
        template: `
            <a dma-skip-link [href]="href()">Skip to main content</a>
            <button type="button">Menu</button>
            <main id="main" [attr.tabindex]="mainTabIndex()"><h1>Main content</h1></main>
        `,
        imports: [SkipLinkComponent],
    })
    class TestComponent {
        public readonly href = signal('#main');
        public readonly mainTabIndex = signal<number | null>(null);
    }

    /**
     * The address of the page, `/privacy`, comes from a mock, so the test can read and change it without changing the
     * address of the test runner.
     */
    async function setupTest(options: { href?: string; mainTabIndex?: number } = {}) {
        const { fixture, harness } = await setupTestEnvironment({
            host: TestComponent,
            harness: SkipLinkHarness,
            providers: [
                { provide: APP_BASE_HREF, useValue: '/' },
                { provide: PlatformLocation, useClass: MockPlatformLocation },
                { provide: MOCK_PLATFORM_LOCATION_CONFIG, useValue: { startUrl: 'http://localhost/privacy' } },
            ],
        });

        if (options.href) {
            fixture.componentInstance.href.set(options.href);
        }
        if (options.mainTabIndex !== undefined) {
            fixture.componentInstance.mainTabIndex.set(options.mainTabIndex);
        }
        TestBed.tick();

        return {
            harness,
            location: TestBed.inject(Location),
            link: page.getByRole('link', { name: 'Skip to main content', exact: true }),
            main: page.getByRole('main'),
        };
    }

    /** Clicks the skip link as `init` describes, and reports whether it let the browser follow the link. */
    function clickAndCheckFollowed(link: ReturnType<typeof page.getByRole>, init: MouseEventInit = {}): boolean {
        const element = link.element() as HTMLAnchorElement;
        let followed = false;

        // Listens on the document, so it runs after the listener of the skip link, and stops the navigation itself.
        document.addEventListener(
            'click',
            (event) => {
                followed = !event.defaultPrevented;
                event.preventDefault();
            },
            { once: true },
        );
        element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...init }));

        return followed;
    }

    it('should be a link named by its label while hidden', async () => {
        const { harness, link } = await setupTest();

        await expect.element(link).toBeInTheDocument();
        expect(await harness.getText()).toBe('Skip to main content');
    });

    it('should link to its target on the current page', async () => {
        const { link } = await setupTest();

        await expect.element(link).toHaveAttribute('href', '/privacy#main');
    });

    it('should follow the current page as the app navigates', async () => {
        const { link, location } = await setupTest();

        location.go('/accessibility');
        TestBed.tick();

        await expect.element(link).toHaveAttribute('href', '/accessibility#main');
    });

    it('should stay hidden until it has focus', async () => {
        const { harness, link } = await setupTest();

        await expect.element(link).not.toHaveFocus();
        expect(await harness.isShown()).toBe(false);
    });

    it('should be the first item to take keyboard focus', async () => {
        const { link } = await setupTest();

        await userEvent.tab();

        await expect.element(link).toHaveFocus();
    });

    it('should show on keyboard focus, pinned to the top left of the viewport', async () => {
        const { harness } = await setupTest();

        await userEvent.tab();

        expect(await harness.isShown()).toBe(true);
        expect(await harness.getBox()).toEqual({
            top: 16,
            left: 16,
            height: 44,
            paddingLeft: '16px',
            paddingRight: '16px',
            borderRadius: '10px',
        });
    });

    it('should draw the colors of the primary button on focus', async () => {
        const { harness } = await setupTest();

        await userEvent.tab();

        expect(await harness.getLook()).toEqual({
            background: readColorToken('--color-accent-default'),
            color: readColorToken('--color-foreground-on-accent'),
            fontWeight: '600',
        });
    });

    it('should draw the focus ring outside itself on focus', async () => {
        const { harness } = await setupTest();

        expect((await harness.getFocusRing()).style).toBe('none');

        await userEvent.tab();

        expect(await harness.getFocusRing()).toEqual({
            style: 'solid',
            color: readColorToken('--color-focus-ring'),
            width: '2px',
            offset: '2px',
        });
    });

    it('should hide again on blur', async () => {
        const { harness, link } = await setupTest();

        await userEvent.tab();
        await userEvent.tab();

        await expect.element(link).not.toHaveFocus();
        expect(await harness.isShown()).toBe(false);
    });

    it('should move focus to its target on Enter', async () => {
        const { main } = await setupTest();

        await userEvent.tab();
        await userEvent.keyboard('{Enter}');

        await expect.element(main).toHaveFocus();
    });

    it('should make its target focusable until the target loses focus', async () => {
        const { main } = await setupTest();

        await userEvent.tab();
        await userEvent.keyboard('{Enter}');

        await expect.element(main).toHaveAttribute('tabindex', '-1');

        (main.element() as HTMLElement).blur();

        await expect.element(main).not.toHaveAttribute('tabindex');
    });

    it('should keep the tabindex that its target already has', async () => {
        const { main } = await setupTest({ mainTabIndex: 0 });

        await userEvent.tab();
        await userEvent.keyboard('{Enter}');
        await expect.element(main).toHaveFocus();
        (main.element() as HTMLElement).blur();

        await expect.element(main).toHaveAttribute('tabindex', '0');
    });

    it('should mark its target until the target loses focus', async () => {
        const { main } = await setupTest();

        await userEvent.tab();
        await userEvent.keyboard('{Enter}');

        await expect.element(main).toHaveAttribute('data-dma-skip-target');

        (main.element() as HTMLElement).blur();

        await expect.element(main).not.toHaveAttribute('data-dma-skip-target');
    });

    it('should leave a target with a tabindex of its own unmarked', async () => {
        const { main } = await setupTest({ mainTabIndex: 0 });

        await userEvent.tab();
        await userEvent.keyboard('{Enter}');

        await expect.element(main).toHaveFocus();
        await expect.element(main).not.toHaveAttribute('data-dma-skip-target');
    });

    it('should draw the focus ring inside the edge of its target', async () => {
        const { harness } = await setupTest();

        expect((await harness.getTargetFocusRing()).style).toBe('none');

        await userEvent.tab();
        await userEvent.keyboard('{Enter}');

        expect(await harness.getTargetFocusRing()).toEqual({
            style: 'solid',
            color: readColorToken('--color-focus-ring'),
            width: '2px',
            offset: '-2px',
        });
    });

    it('should not follow the link when it moves focus', async () => {
        const { link } = await setupTest();

        expect(clickAndCheckFollowed(link)).toBe(false);
    });

    it('should follow the link when no element has the id it names', async () => {
        const { link, main } = await setupTest({ href: '#content' });

        expect(clickAndCheckFollowed(link)).toBe(true);
        await expect.element(main).not.toHaveFocus();
    });

    it.each([
        { name: 'Ctrl', init: { ctrlKey: true } },
        { name: 'Meta', init: { metaKey: true } },
        { name: 'Shift', init: { shiftKey: true } },
        { name: 'Alt', init: { altKey: true } },
        { name: 'the middle button', init: { button: 1 } },
    ])('should leave a click with $name to the browser', async ({ init }) => {
        const { link, main } = await setupTest();

        expect(clickAndCheckFollowed(link, init)).toBe(true);
        await expect.element(main).not.toHaveFocus();
    });

    it('should follow a link to another page', async () => {
        const { link } = await setupTest({ href: '/rules' });

        await expect.element(link).toHaveAttribute('href', '/rules');
        expect(clickAndCheckFollowed(link)).toBe(true);
    });
});
