import { expect, type Locator, type Page, test } from '@playwright/test';

/** A legal page, and a part of its content that only that page holds. */
interface LegalPage {
    name: string;
    path: string;
    host: string;
    content: (article: Locator) => Locator;
}

const legalPages: LegalPage[] = [
    {
        name: 'Privacy',
        path: '/privacy',
        host: 'dma-privacy-page',
        content: (article) => article.getByRole('table', { name: 'Data we process' }),
    },
    {
        name: 'Accessibility',
        path: '/accessibility',
        host: 'dma-accessibility-page',
        content: (article) => article.getByRole('region', { name: 'At a glance' }).getByRole('definition').first(),
    },
];

/** Expects the legal page: its title, its heading, the date it was last updated, and the content only it holds. */
async function expectLegalPage(page: Page, { name, host, content }: LegalPage) {
    const article = page.locator(`${host} article`);

    await expect(page).toHaveTitle(`${name} - Critsource`);
    await expect(article.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(article.locator('header time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
    await expect(content(article)).toBeVisible();
}

/** The heading that a link of On this page points at, by the id in the hash of its `href`, such as `/privacy#scope`. */
async function headingOf(page: Page, link: Locator) {
    const href = (await link.getAttribute('href')) ?? '';

    return page.locator(`[id="${decodeURIComponent(href.slice(href.indexOf('#') + 1))}"]`);
}

/** Expects each link of On this page to point at a section of the page at `path`, as its path plus a hash. */
async function expectOnThisPageLinks(page: Page, path: string) {
    const links = await page.getByRole('navigation', { name: 'On this page' }).getByRole('link').all();

    expect(links.length).toBeGreaterThan(1);
    for (const link of links) {
        await expect(link).toHaveAttribute('href', new RegExp(`^${path}#[a-z0-9-]+$`));
    }
}

for (const legalPage of legalPages) {
    const { name, path } = legalPage;

    test.describe(`${name} page`, () => {
        test.describe('without JavaScript', () => {
            test.use({ javaScriptEnabled: false });

            test('shows the prerendered statement', async ({ page }) => {
                await page.goto(path);

                await expectLegalPage(page, legalPage);
                // Hydration removes the ngh attribute that prerendering adds to the root element, so the app never
                // booted.
                await expect(page.locator('dma-root')).toHaveAttribute('ngh');
            });

            test('jumps to a section from On this page without leaving the page', async ({ page }) => {
                await page.goto(path);
                await expectOnThisPageLinks(page, path);
                const link = page.getByRole('navigation', { name: 'On this page' }).getByRole('link').nth(1);
                const heading = await headingOf(page, link);

                await link.click();

                await expect(page).toHaveURL((await link.getAttribute('href')) ?? '');
                await expect(heading).toBeInViewport();
                await expectLegalPage(page, legalPage);
            });
        });

        test('serves the statement at its path, with no redirect', async ({ request }) => {
            const response = await request.get(path, { maxRedirects: 0 });

            expect(response.status()).toBe(200);
            expect(await response.text()).toContain(`<title>${name} - Critsource</title>`);
        });

        test('hydrates the statement without errors', async ({ page }) => {
            const errors: string[] = [];
            page.on('console', (message) => {
                if (message.type() === 'error' || message.type() === 'warning') {
                    errors.push(message.text());
                }
            });
            page.on('pageerror', (error) => errors.push(error.message));

            await page.goto(path);

            // Prerendering marks the root element with ng-server-context and ngh, and hydration removes ngh.
            const root = page.locator('dma-root');
            await expect(root).toHaveAttribute('ng-server-context', 'ssg');
            await expect(root).not.toHaveAttribute('ngh');
            await expectLegalPage(page, legalPage);
            await expectOnThisPageLinks(page, path);
            expect(errors).toEqual([]);
        });

        test(`marks the ${name} link of the footer as the current page`, async ({ page }) => {
            await page.goto('/');
            const link = page.getByRole('contentinfo').getByRole('link', { name, exact: true });
            await expect(link).not.toHaveAttribute('aria-current');

            await link.click();

            await expect(page).toHaveURL(path);
            await expectLegalPage(page, legalPage);
            await expect(link).toHaveAttribute('aria-current', 'page');
        });

        test('restores the title of the app on the way back home', async ({ page }) => {
            await page.goto(path);

            await page.getByRole('banner').getByRole('link', { name: 'Critsource', exact: true }).click();

            await expect(page).toHaveURL('/');
            await expect(page).toHaveTitle('Critsource');
        });

        test('jumps to a section from On this page without leaving the page', async ({ page }) => {
            await page.goto(path);
            // Hydration removes ngh, so the links handle the click from here on.
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            let pageLoads = 0;
            page.on('domcontentloaded', () => {
                pageLoads += 1;
            });
            const link = page.getByRole('navigation', { name: 'On this page' }).getByRole('link').nth(1);
            const heading = await headingOf(page, link);

            await link.click();

            await expect(page).toHaveURL((await link.getAttribute('href')) ?? '');
            await expect(heading).toBeInViewport();
            await expect(heading).toBeFocused();
            await expect(link).toHaveAttribute('aria-current', 'location');
            expect(pageLoads).toBe(0);
        });

        test('opens a section of On this page in a new tab on Ctrl+click (Cmd+click on macOS)', async ({
            context,
            page,
        }) => {
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const link = page.getByRole('navigation', { name: 'On this page' }).getByRole('link').nth(1);

            const [tab] = await Promise.all([
                context.waitForEvent('page'),
                link.click({ modifiers: ['ControlOrMeta'] }),
            ]);

            await expect(tab).toHaveURL((await link.getAttribute('href')) ?? '');
            await expect(page).toHaveURL(path);
        });

        // At 694 and 800 px, the jump to a short section left the heading after it in the top third, and On this page
        // marked the next section. At 1300 px, the end of the page keeps the heading of the last section below the top
        // third, and On this page marked an earlier section.
        for (const height of [694, 800, 1300]) {
            test(`marks each section of On this page it jumps to, at ${String(height)} px tall`, async ({ page }) => {
                await page.setViewportSize({ width: 1440, height });
                await page.goto(path);
                await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
                const links = await page.getByRole('navigation', { name: 'On this page' }).getByRole('link').all();

                for (const link of links) {
                    await link.click();
                    await expect(link).toHaveAttribute('aria-current', 'location');
                }
            });
        }

        test('marks the section of On this page again on Back from another page', async ({ page }) => {
            // At this height, the router scrolled a short section back into view with the heading after it in the top
            // third, and On this page marked the next section.
            await page.setViewportSize({ width: 1440, height: 720 });
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const links = await page.getByRole('navigation', { name: 'On this page' }).getByRole('link').all();

            for (const link of links) {
                await link.click();
                await page.getByRole('banner').getByRole('link', { name: 'FAQ' }).click();
                await expect(page).toHaveURL('/#faq');
                await page.goBack();

                await expect(page).toHaveURL((await link.getAttribute('href')) ?? '');
                await expect(link).toHaveAttribute('aria-current', 'location');
            }
        });

        test('marks the section of On this page again on Back from another section', async ({ page }) => {
            // Back left the page at the section the reader came from, so On this page didn't mark the section in the
            // address.
            await page.setViewportSize({ width: 1440, height: 800 });
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const links = await page.getByRole('navigation', { name: 'On this page' }).getByRole('link').all();

            for (const link of links) {
                await link.click();
                await expect(link).toHaveAttribute('aria-current', 'location');
            }
            for (const link of links.slice(0, -1).reverse()) {
                await page.goBack();

                await expect(page).toHaveURL((await link.getAttribute('href')) ?? '');
                await expect(link).toHaveAttribute('aria-current', 'location');
            }
        });

        test('keeps the section of On this page on Back and Forward', async ({ page }) => {
            // At this height, a heading scrolled flush to the top, past its scroll margin, made On this page of Privacy
            // mark the last section rather than the one before it.
            await page.setViewportSize({ width: 1280, height: 751 });
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const links = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
            // The second link, since On this page marks the first before the reader scrolls, and the one before the
            // last, which it marked wrong at this height.
            const [earlier, later] = [links.nth(1), links.nth(-2)];

            await earlier.click();
            await later.click();
            await expect(later).toHaveAttribute('aria-current', 'location');
            await page.goBack();
            await expect(page).toHaveURL((await earlier.getAttribute('href')) ?? '');
            await expect(earlier).toHaveAttribute('aria-current', 'location');
            await page.goForward();

            await expect(page).toHaveURL((await later.getAttribute('href')) ?? '');
            await expect(later).toHaveAttribute('aria-current', 'location');
        });

        test('leaves the scroll within a section of On this page to the browser on Back and Forward', async ({
            page,
        }) => {
            await page.setViewportSize({ width: 1280, height: 751 });
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const links = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
            const [earlier, later] = [links.nth(1), links.nth(-2)];
            await earlier.click();
            await later.click();
            await page.evaluate("window.scrollBy({ top: 300, behavior: 'instant' })");
            const scrollY = await page.evaluate<number>('window.scrollY');

            // The router stamps an entry the first time it returns to it, so the second round goes back to stamped
            // entries.
            for (const round of [1, 2]) {
                await page.goBack();
                await expect(page, `Back, round ${String(round)}`).toHaveURL(
                    (await earlier.getAttribute('href')) ?? '',
                );
                await page.goForward();

                await expect(page).toHaveURL((await later.getAttribute('href')) ?? '');
                await expect
                    .poll(() => page.evaluate<number>('window.scrollY'), { message: `Forward, round ${String(round)}` })
                    .toBe(scrollY);
            }
        });

        test('returns to the top of the page on Back from a section of On this page', async ({ page }) => {
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const link = page.getByRole('navigation', { name: 'On this page' }).getByRole('link').nth(1);

            await link.click();
            await expect(page).toHaveURL((await link.getAttribute('href')) ?? '');
            expect(await page.evaluate<number>('window.scrollY'), 'the link moves the page').not.toBe(0);
            await page.goBack();

            await expect(page).toHaveURL(path);
            await expect.poll(() => page.evaluate<number>('window.scrollY')).toBe(0);
        });

        test('returns to the section the reader left on Back from another section of On this page', async ({
            page,
        }) => {
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const links = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
            const [a, b, c] = [links.nth(1), links.nth(2), links.nth(3)];
            const readScrollY = () => page.evaluate<number>('window.scrollY');

            await a.click();
            const scrollYAtA = await readScrollY();
            await b.click();
            expect(await readScrollY(), 'b moves the page').not.toBe(scrollYAtA);
            await page.goBack();

            await expect(page).toHaveURL((await a.getAttribute('href')) ?? '');
            await expect.poll(readScrollY, { message: 'Back from b' }).toBe(scrollYAtA);

            await c.click();
            expect(await readScrollY(), 'c moves the page').not.toBe(scrollYAtA);
            await page.goBack();

            await expect(page).toHaveURL((await a.getAttribute('href')) ?? '');
            await expect.poll(readScrollY, { message: 'Back from c' }).toBe(scrollYAtA);
        });

        test('leaves focus where it is on Back to the section of On this page that the router shows', async ({
            page,
        }) => {
            await page.goto(path);
            await expect(page.locator('dma-root')).not.toHaveAttribute('ngh');
            const links = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
            // The second, third, and fourth links, since On this page marks the first before the reader scrolls.
            const [a, b, c] = [links.nth(1), links.nth(2), links.nth(3)];
            const heading = await headingOf(page, a);

            // Back to the entry of `a` makes it the address of the router, so the router skips the second Back to it.
            await a.click();
            await b.click();
            await page.goBack();
            await c.click();
            await page.goBack();

            await expect(page).toHaveURL((await a.getAttribute('href')) ?? '');
            await expect(heading).not.toBeFocused();
            await expect(heading).not.toHaveAttribute('tabindex');
        });
    });
}
