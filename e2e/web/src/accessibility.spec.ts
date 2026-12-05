import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/** Each public page, by the path that shows it. */
const pages = [
    { name: 'landing', path: '/' },
    { name: 'Privacy', path: '/privacy' },
    { name: 'Accessibility', path: '/accessibility' },
    { name: 'Not found', path: '/does-not-exist' },
];

// Axe's tags for WCAG 2.0, 2.1, and 2.2 at levels A and AA, the standard the Accessibility page names. Axe skips its
// experimental and deprecated rules under them, such as css-orientation-lock (1.3.4).
const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** Adds a test that scans each page in each theme, at the viewport of the describe block that calls it. */
function scanEachPage(): void {
    for (const colorScheme of ['dark', 'light'] as const) {
        for (const { name, path } of pages) {
            test(`finds no WCAG 2.2 AA violation on the ${name} page in the ${colorScheme} theme`, async ({ page }) => {
                await page.emulateMedia({ colorScheme });
                await page.goto(path);
                // Hydration removes the ngh attribute that prerendering adds to the root element, so axe scans the page
                // the reader uses.
                await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');

                const { violations } = await new AxeBuilder({ page }).withTags(wcagTags).analyze();

                expect(
                    violations.map(({ id, help, nodes }) => ({ id, help, targets: nodes.map(({ target }) => target) })),
                ).toEqual([]);
            });
        }
    }
}

test.describe('accessibility', () => {
    scanEachPage();

    test.describe('at 320 px', () => {
        test.use({ viewport: { width: 320, height: 640 } });

        scanEachPage();
    });
});
