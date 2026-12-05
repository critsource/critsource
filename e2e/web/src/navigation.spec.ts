import { expect, type Page, test } from '@playwright/test';

/** The pages that the header and the footer show on, each with the shell around it. */
const paths = ['/', '/privacy', '/accessibility', '/a-page-that-does-not-exist'];

/** The nav links of the header that lead to a section of the landing page, and the id of that section. */
const sectionLinks = [
    { name: 'Features', id: 'features' },
    { name: 'FAQ', id: 'faq' },
];

const githubUrl = 'https://github.com/critsource/critsource';

/** The link groups of the footer, each with the name and target of its links, in order. */
const footerGroups = {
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
        { name: 'Privacy', href: '/privacy' },
        { name: 'Accessibility', href: '/accessibility' },
    ],
};

/**
 * Waits until hydration removes the ngh attribute that prerendering adds to the root element, then counts the page
 * loads from there on, so a test can tell that the router handled a link rather than the browser.
 */
async function waitForHydration(page: Page) {
    await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
    const loads = { count: 0 };

    page.on('domcontentloaded', () => {
        loads.count += 1;
    });

    return loads;
}

test.describe('header nav', () => {
    test.describe('without JavaScript', () => {
        test.use({ javaScriptEnabled: false });

        for (const path of paths) {
            test(`links to the sections of the landing page at ${path}`, async ({ page }) => {
                await page.goto(path);

                const nav = page.getByRole('banner').getByRole('navigation', { name: 'Main' });

                await expect(nav.getByRole('link')).toHaveText(['Features', 'Roadmap', 'FAQ']);
                for (const { name, id } of sectionLinks) {
                    await expect(nav.getByRole('link', { name })).toHaveAttribute('href', `/#${id}`);
                }
                await expect(nav.getByRole('link', { name: 'Roadmap' })).toHaveAttribute(
                    'href',
                    'https://github.com/critsource/critsource/blob/main/ROADMAP.md',
                );
                await expect(page.locator('header [aria-current], dialog [aria-current]')).toHaveCount(0);
            });
        }

        for (const { name, id } of sectionLinks) {
            test(`scrolls to the ${id} section from another page`, async ({ page }) => {
                await page.goto('/privacy');

                await page.getByRole('banner').getByRole('link', { name }).click();

                await expect(page).toHaveURL(`/#${id}`);
                await expect(page.locator(`section#${id}`)).toBeInViewport();
            });
        }
    });

    for (const { name, id } of sectionLinks) {
        test(`scrolls to the ${id} section from another page once the app hydrates`, async ({ page }) => {
            await page.goto('/privacy');
            const loads = await waitForHydration(page);

            await page.getByRole('banner').getByRole('link', { name }).click();

            await expect(page).toHaveURL(`/#${id}`);
            await expect(page.locator(`section#${id}`)).toBeInViewport();
            await expect(page.locator(`section#${id}`)).toBeFocused();
            expect(loads.count).toBe(0);
        });

        test(`returns to the ${id} section on Back and Forward`, async ({ page }) => {
            await page.goto('/privacy');
            const loads = await waitForHydration(page);
            await page.evaluate("window.scrollTo({ top: 800, behavior: 'instant' })");

            // A click would first scroll the link, at the top of the page, into view, so the test dispatches the event
            // to leave the page at 800 px.
            await page.getByRole('banner').getByRole('link', { name }).dispatchEvent('click');
            await expect(page.locator(`section#${id}`)).toBeInViewport();
            await page.goBack();
            await expect(page).toHaveURL('/privacy');
            await expect.poll(() => page.evaluate<number>('window.scrollY')).toBe(800);
            await page.goForward();

            await expect(page).toHaveURL(`/#${id}`);
            await expect(page.locator(`section#${id}`)).toBeInViewport();
            await expect(page.locator(`section#${id}`)).not.toBeFocused();
            expect(loads.count).toBe(0);
        });

        test(`closes the mobile menu and scrolls to the ${id} section from another page`, async ({ page }) => {
            await page.setViewportSize({ width: 390, height: 844 });
            await page.goto('/privacy');
            const loads = await waitForHydration(page);

            await page.getByRole('button', { name: 'Menu' }).click();
            await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name }).click();

            await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
            await expect(page).toHaveURL(`/#${id}`);
            await expect(page.locator(`section#${id}`)).toBeInViewport();
            await expect(page.locator(`section#${id}`)).toBeFocused();
            expect(loads.count).toBe(0);
        });
    }
});

test.describe('skip link', () => {
    const skipLink = (page: Page) => page.getByRole('link', { name: 'Skip to main content' });

    test.describe('without JavaScript', () => {
        test.use({ javaScriptEnabled: false });

        // The Not found page is prerendered once, at /not-found, so the test after this loop covers its skip link.
        for (const path of paths.filter((path) => path !== '/a-page-that-does-not-exist')) {
            test(`skips to the main content of ${path}`, async ({ page }) => {
                await page.goto(path);

                await expect(skipLink(page)).toHaveAttribute('href', `${path}#main`);
                await page.keyboard.press('Tab');
                await expect(skipLink(page)).toBeFocused();
                await page.keyboard.press('Enter');

                await expect(page).toHaveURL(`${path}#main`);
                await expect(page.getByRole('main')).toBeVisible();
            });
        }

        test('skips to the main content of the prerendered Not found page on an unknown path', async ({ page }) => {
            await page.goto('/a-page-that-does-not-exist');

            await expect(skipLink(page)).toHaveAttribute('href', '/not-found#main');
            await page.keyboard.press('Tab');
            await expect(skipLink(page)).toBeFocused();
            await page.keyboard.press('Enter');

            await expect(page).toHaveURL('/not-found#main');
            await expect(page.getByRole('main')).toBeVisible();
        });
    });

    for (const path of paths) {
        test(`points at the main content of ${path} once the app hydrates`, async ({ page }) => {
            await page.goto(path);
            await waitForHydration(page);

            await expect(skipLink(page)).toHaveAttribute('href', `${path}#main`);
        });
    }

    test('follows the page that the reader navigates to', async ({ page }) => {
        await page.goto('/');
        const loads = await waitForHydration(page);

        await page.getByRole('contentinfo').getByRole('link', { name: 'Privacy', exact: true }).click();

        await expect(page).toHaveURL('/privacy');
        await expect(skipLink(page)).toHaveAttribute('href', '/privacy#main');
        expect(loads.count).toBe(0);
    });
});

test.describe('footer links', () => {
    test.use({ javaScriptEnabled: false });

    for (const path of paths) {
        test(`lists the project, community, and legal links at ${path}`, async ({ page }) => {
            await page.goto(path);

            for (const [group, links] of Object.entries(footerGroups)) {
                const nav = page.getByRole('contentinfo').getByRole('navigation', { name: group, exact: true });

                await expect(nav.getByRole('link')).toHaveText(links.map(({ name }) => name));
                for (const { name, href } of links) {
                    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
                }
            }
        });
    }
});
