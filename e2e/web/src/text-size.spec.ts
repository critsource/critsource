import { expect, type Page, test } from '@playwright/test';

/** Each page that fits a narrow screen at a large text size, by the path that shows it. */
const pages = [{ name: 'landing', path: '/' }];

/** The default font size of a browser, and the one a reader sets for text at 200%, in px. */
const DEFAULT_FONT_SIZE = 16;
const LARGE_FONT_SIZE = 32;

/**
 * Lists the parts of the main content that do not fit: each box or line of text past a side of the viewport, and each box
 * that scrolls or clips its content. The header and the footer are left out, since #762 tracks them.
 */
const findMisfits = `(() => {
    const { clientWidth } = document.documentElement;
    const misfits = [];

    for (const element of document.querySelectorAll('main *')) {
        const name = element.localName + (element.classList.length ? '.' + [...element.classList].join('.') : '');
        const boxes = [element.getBoundingClientRect()];

        for (const node of element.childNodes) {
            if (node.nodeType === Node.TEXT_NODE) {
                const range = document.createRange();
                range.selectNodeContents(node);
                boxes.push(...range.getClientRects());
            }
        }
        if (boxes.some((box) => box.width > 0 && (box.left < -0.5 || box.right > clientWidth + 0.5))) {
            misfits.push(name + ' runs past the viewport');
        }

        const { overflowX, overflowY } = getComputedStyle(element);
        const scrollsX = overflowX !== 'visible' && element.scrollWidth > element.clientWidth + 1;
        const scrollsY = overflowY !== 'visible' && element.scrollHeight > element.clientHeight + 1;
        if (element.clientWidth > 0 && (scrollsX || scrollsY)) {
            misfits.push(name + ' scrolls or clips its content');
        }
    }
    return misfits;
})()`;

/** Lists the font size in px of each element of the main content that holds text, in the order of the page. */
const readFontSizes = `[...document.querySelectorAll('main *')]
    .filter((element) => [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.data.trim()))
    .map((element) => parseFloat(getComputedStyle(element).fontSize))`;

/** Opens the page with the default font size that a reader sets in the settings of the browser, once it hydrates. */
async function openAt(page: Page, path: string, fontSize: number) {
    const session = await page.context().newCDPSession(page);
    await session.send('Page.enable');
    await session.send('Page.setFontSizes', { fontSizes: { standard: fontSize } });
    await page.goto(path);
    await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
    await expect(page.locator('html')).toHaveCSS('font-size', `${String(fontSize)}px`);
    await page.evaluate('document.fonts.ready.then(() => undefined)');
}

test.describe('text size', () => {
    test.describe('at 320 px with a default font size of 32 px', () => {
        test.use({ viewport: { width: 320, height: 640 } });

        for (const { name, path } of pages) {
            test(`fits the content of the ${name} page, with every disclosure open and on every tab`, async ({
                page,
            }) => {
                await openAt(page, path, LARGE_FONT_SIZE);

                const main = page.getByRole('main');
                await page.evaluate(
                    `for (const details of document.querySelectorAll('main details')) details.open = true`,
                );

                expect(await page.evaluate<string[]>(findMisfits)).toEqual([]);
                for (const tab of await main.getByRole('tab').all()) {
                    await tab.click();
                    await expect(tab).toHaveAttribute('aria-selected', 'true');

                    expect(await page.evaluate<string[]>(findMisfits)).toEqual([]);
                }
            });

            test(`doubles the size of every text of the ${name} page`, async ({ page }) => {
                await openAt(page, path, DEFAULT_FONT_SIZE);
                const sizes = await page.evaluate<number[]>(readFontSizes);

                await openAt(page, path, LARGE_FONT_SIZE);

                expect(sizes.length).toBeGreaterThan(0);
                expect(await page.evaluate<number[]>(readFontSizes)).toEqual(sizes.map((size) => size * 2));
            });
        }
    });
});
