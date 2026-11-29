import { expect, type Page, test } from '@playwright/test';

/** The pages that the header shows on, each with the shell around it. */
const paths = ['/', '/privacy', '/accessibility', '/a-page-that-does-not-exist'];

/** The nav links of the header that lead to a section of the landing page, and the id of that section. */
const sectionLinks = [
    { name: 'Features', id: 'features' },
    { name: 'FAQ', id: 'faq' },
];

/** Waits until hydration removes the ngh attribute that prerendering adds to the root element. */
async function waitForHydration(page: Page) {
    await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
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
            await waitForHydration(page);

            await page.getByRole('banner').getByRole('link', { name }).click();

            await expect(page).toHaveURL(`/#${id}`);
            await expect(page.locator(`section#${id}`)).toBeInViewport();
        });

        test(`closes the mobile menu and scrolls to the ${id} section from another page`, async ({ page }) => {
            await page.setViewportSize({ width: 390, height: 844 });
            await page.goto('/privacy');
            await waitForHydration(page);

            await page.getByRole('button', { name: 'Menu' }).click();
            await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name }).click();

            await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
            await expect(page).toHaveURL(`/#${id}`);
            await expect(page.locator(`section#${id}`)).toBeInViewport();
        });
    }
});
