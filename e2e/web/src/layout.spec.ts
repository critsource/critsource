import { expect, type Locator, test } from '@playwright/test';

/**
 * Where the content of the header, every Section, and the footer starts at each width. Up to 1440 px, it starts on the
 * page margin of each Viewport theme, `space.page-inline`, at the widths around its breakpoints: Mobile below 600 px,
 * Tablet from 600 px, and Desktop from 1024 px. Above 1440 px, it starts at the edge of the page column, 1200 px wide
 * and centered.
 */
const starts = [
    { width: 390, start: 20 },
    { width: 600, start: 48 },
    { width: 768, start: 48 },
    { width: 1023, start: 48 },
    { width: 1024, start: 120 },
    { width: 1440, start: 120 },
    { width: 1600, start: 200 },
    { width: 1920, start: 360 },
    { width: 2560, start: 680 },
] as const;

/**
 * Reads the left edge of an element in the viewport.
 * @param locator - The element to measure.
 * @returns The distance in px from the left of the viewport, or `undefined` when the element is not rendered.
 */
async function leftEdge(locator: Locator) {
    return (await locator.boundingBox())?.x;
}

test.describe('layout', () => {
    for (const { width, start } of starts) {
        test(`lines the header, the hero, and the footer up at ${String(width)} px`, async ({ page }) => {
            await page.setViewportSize({ width, height: 900 });
            await page.goto('/');

            const home = page.locator('header[dma-header] a[href="/"]');
            const hero = page.locator('dma-landing-page section.hero .text');
            const brand = page.locator('footer[dma-footer] .brand');

            await expect(home).toBeVisible();
            expect(await leftEdge(home)).toBe(start);
            expect(await leftEdge(hero)).toBe(start);
            expect(await leftEdge(brand)).toBe(start);
        });
    }
});
