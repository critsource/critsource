import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { InMemoryStorage, provideBrowserStorage, setupTestEnvironment } from '@critsource/ui-web/testing';
import { type Locator, page, userEvent } from 'vitest/browser';
import { RootComponent } from './root.component';
import { RootHarness } from '../../testing';

describe('RootComponent', () => {
    @Component({
        template: `<dma-root />`,
        imports: [RootComponent],
    })
    class TestComponent {}

    @Component({
        template: `<p>Routed page</p>`,
    })
    class RoutedPage {}

    const githubUrl = 'https://github.com/critsource/critsource';
    const navLinks = [
        { name: 'Features', href: '/#features' },
        { name: 'Roadmap', href: 'https://github.com/critsource/critsource/blob/main/ROADMAP.md' },
        { name: 'FAQ', href: '/#faq' },
    ];

    /** The name and target of each link in a navigation, in order. */
    const linksOf = (navigation: Locator) =>
        navigation
            .getByRole('link')
            .elements()
            .map((link) => ({ name: link.textContent.trim(), href: link.getAttribute('href') }));

    async function setupTest() {
        const { fixture, harness } = await setupTestEnvironment({
            host: TestComponent,
            harness: RootHarness,
            providers: [
                provideRouter([
                    { path: '', component: RoutedPage },
                    { path: 'privacy', component: RoutedPage },
                    { path: 'accessibility', component: RoutedPage },
                ]),
                provideBrowserStorage(new InMemoryStorage()),
            ],
        });

        await TestBed.inject(Router).navigateByUrl('/');
        await fixture.whenStable();

        return { fixture, harness };
    }

    const menuButton = () => page.getByRole('button', { name: 'Menu', exact: true });
    const closeButton = () => page.getByRole('button', { name: 'Close', exact: true });

    afterEach(async () => {
        await page.viewport(innerWidth, innerHeight);
    });

    describe('skip link', () => {
        it('should point at the main content of the landing page', async () => {
            await setupTest();

            await expect
                .element(page.getByRole('link', { name: 'Skip to main content', exact: true }))
                .toHaveAttribute('href', '/#main');
        });

        it('should point at the main content of the page the reader navigates to', async () => {
            const { fixture } = await setupTest();

            await TestBed.inject(Router).navigateByUrl('/privacy');
            await fixture.whenStable();

            await expect
                .element(page.getByRole('link', { name: 'Skip to main content', exact: true }))
                .toHaveAttribute('href', '/privacy#main');
        });

        it('should be the first item to take keyboard focus', async () => {
            await setupTest();

            await userEvent.tab();

            await expect.element(page.getByRole('link', { name: 'Skip to main content', exact: true })).toHaveFocus();
        });

        it('should move focus to the main content', async () => {
            await setupTest();

            await userEvent.tab();
            await userEvent.keyboard('{Enter}');

            await expect.element(page.getByRole('main')).toHaveFocus();
        });
    });

    describe('header', () => {
        it('should link home from the logo', async () => {
            const { harness } = await setupTest();

            expect(await (await harness.getHeader()).getLogo()).not.toBeNull();
            await expect
                .element(page.getByRole('banner').getByRole('link', { name: 'Critsource', exact: true }))
                .toHaveAttribute('href', '/');
        });

        it('should link to GitHub from a button', async () => {
            const { harness } = await setupTest();
            await page.viewport(1440, 900);

            expect(await (await harness.getHeader()).getGitHubButton()).not.toBeNull();
            await expect
                .element(page.getByRole('banner').getByRole('link', { name: 'GitHub', exact: true }))
                .toHaveAttribute('href', githubUrl);
        });

        it('should hold the theme picker', async () => {
            const { harness } = await setupTest();
            await page.viewport(1440, 900);

            expect(await (await harness.getHeader()).isShown('theme')).toBe(true);
        });

        it('should link to Features, Roadmap, and FAQ from its nav, in order', async () => {
            const { harness } = await setupTest();
            await page.viewport(1440, 900);

            expect(await (await harness.getHeader()).getNavLinks()).toHaveLength(3);
            expect(linksOf(page.getByRole('banner').getByRole('navigation', { name: 'Main', exact: true }))).toEqual(
                navLinks,
            );
        });

        it.each(['/', '/#features', '/#faq', '/privacy'])(
            'should mark no nav link as the current page at %s',
            async (url) => {
                const { fixture, harness } = await setupTest();
                await page.viewport(1440, 900);

                await TestBed.inject(Router).navigateByUrl(url);
                await fixture.whenStable();

                const links = await (await harness.getHeader()).getNavLinks();

                expect(await Promise.all(links.map((link) => link.isCurrent()))).toEqual([false, false, false]);
                expect(document.querySelectorAll('header [aria-current], dialog [aria-current]')).toHaveLength(0);
            },
        );
    });

    describe('main', () => {
        it('should hold the routed page', async () => {
            const { harness } = await setupTest();

            expect(await (await harness.getMain()).text()).toBe('Routed page');
            await expect.element(page.getByRole('main').getByText('Routed page')).toBeInTheDocument();
        });

        it('should be the only main landmark', async () => {
            await setupTest();

            expect(document.querySelectorAll('main')).toHaveLength(1);
            expect(document.querySelector('main')?.id).toBe('main');
        });
    });

    describe('footer', () => {
        const legalLinks = [
            { name: 'Privacy', path: '/privacy' },
            { name: 'Accessibility', path: '/accessibility' },
        ];
        const legalLink = (name: string) =>
            page.getByRole('navigation', { name: 'Legal', exact: true }).getByRole('link', { name, exact: true });
        const groupLinks = {
            Project: [
                { name: 'Roadmap', href: `${githubUrl}/blob/main/ROADMAP.md` },
                { name: 'Changelog', href: `${githubUrl}/releases` },
                { name: 'Source on GitHub', href: githubUrl },
            ],
            Community: [
                { name: 'Discussions', href: `${githubUrl}/discussions` },
                { name: 'Contributing', href: `${githubUrl}/blob/main/CONTRIBUTING.md` },
                { name: 'Code of conduct', href: `${githubUrl}/blob/main/CODE_OF_CONDUCT.md` },
                { name: 'support@critsource.com', href: 'mailto:support@critsource.com' },
            ],
            Legal: [
                { name: 'MIT License', href: `${githubUrl}/blob/main/LICENSE` },
                ...legalLinks.map(({ name, path }) => ({ name, href: path })),
            ],
        };

        it('should hold the project group, then the community group, then the legal group', async () => {
            const { harness } = await setupTest();

            const groups = await harness.getLinkGroups();

            expect(await Promise.all(groups.map((group) => group.getHeadingText()))).toEqual(Object.keys(groupLinks));
        });

        it.each(Object.entries(groupLinks))('should list the links of the %s group, in order', async (group, links) => {
            await setupTest();

            expect(linksOf(page.getByRole('navigation', { name: group, exact: true }))).toEqual(links);
        });

        it('should mark no link as the current page on the landing page', async () => {
            await setupTest();

            expect(document.querySelectorAll('footer [aria-current]')).toHaveLength(0);
        });

        it.each(legalLinks)('should mark only the $name link as the current page at $path', async ({ name, path }) => {
            const { fixture } = await setupTest();

            await TestBed.inject(Router).navigateByUrl(path);
            await fixture.whenStable();

            await expect.element(legalLink(name)).toHaveAttribute('aria-current', 'page');
            expect(document.querySelectorAll('footer [aria-current]')).toHaveLength(1);
        });
    });

    describe('mobile menu', () => {
        beforeEach(async () => {
            await page.viewport(375, 812);
        });

        it('should stay closed until the reader presses the Menu button', async () => {
            const { harness } = await setupTest();

            expect(await (await harness.getMobileMenu()).isOpen()).toBe(false);
        });

        it('should open when the reader presses the Menu button', async () => {
            const { harness } = await setupTest();

            await (await harness.getHeader()).pressMenu();

            expect(await (await harness.getMobileMenu()).isOpen()).toBe(true);
            await expect.element(page.getByRole('dialog', { name: 'Menu', exact: true })).toBeInTheDocument();
        });

        it('should return focus to the Menu button when it closes', async () => {
            const { harness } = await setupTest();
            await (await harness.getHeader()).pressMenu();

            await userEvent.click(closeButton());

            expect(await (await harness.getMobileMenu()).isOpen()).toBe(false);
            await expect.element(menuButton()).toHaveFocus();
        });

        it('should link to GitHub from a button', async () => {
            const { harness } = await setupTest();
            await (await harness.getHeader()).pressMenu();

            expect(await (await harness.getMobileMenu()).getGithubButton()).toBeDefined();
            await expect
                .element(page.getByRole('dialog').getByRole('link', { name: 'GitHub', exact: true }))
                .toHaveAttribute('href', githubUrl);
        });

        it('should link to Features, Roadmap, and FAQ as rows of its nav, in order', async () => {
            const { harness } = await setupTest();
            await (await harness.getHeader()).pressMenu();

            const links = await (await harness.getMobileMenu()).getNavLinks();

            expect(await Promise.all(links.map((link) => link.getText()))).toEqual(navLinks.map(({ name }) => name));
            expect(linksOf(page.getByRole('dialog').getByRole('navigation', { name: 'Main', exact: true }))).toEqual(
                navLinks,
            );
        });

        // Roadmap and GitHub leave the site, so a listener on the document keeps the browser from following them, which
        // would unload the test page.
        it.each(['Features', 'Roadmap', 'FAQ', 'GitHub'])('should close when the reader follows %s', async (name) => {
            const stayOnPage = (event: MouseEvent) => {
                event.preventDefault();
            };
            document.addEventListener('click', stayOnPage);
            onTestFinished(() => {
                document.removeEventListener('click', stayOnPage);
            });
            const { harness } = await setupTest();
            await (await harness.getHeader()).pressMenu();

            await userEvent.click(page.getByRole('dialog').getByRole('link', { name, exact: true }));

            expect(await (await harness.getMobileMenu()).isOpen()).toBe(false);
        });

        it('should close when the reader follows the link home', async () => {
            const { harness } = await setupTest();
            await (await harness.getHeader()).pressMenu();

            await userEvent.click(page.getByRole('dialog').getByRole('link', { name: 'Critsource', exact: true }));

            expect(await (await harness.getMobileMenu()).isOpen()).toBe(false);
        });
    });
});
