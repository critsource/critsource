import { expect, type Page, test } from '@playwright/test';

const title = 'Page not found - Critsource';
const heading = 'This page isn’t on the map';

// nginx marks not-found/ as internal, so a request for the page itself gets the same answer as any unknown path.
const unknownPaths = ['/does-not-exist', '/a/deeper/path', '/not-found', '/not-found/', '/not-found/index.html'];

/** The title and description that the broken link report fills in for `missingUrl`. */
function reportOf(missingUrl: string) {
    return {
        title: `${missingUrl} opens the Not found page`,
        description: `The link ${missingUrl} opens the Not found page.\n\nI found the link on: `,
    };
}

/** The fields that the broken link report fills in on the Bug form, read from its link once the app has booted. */
async function readReport(page: Page) {
    const href = await page.getByRole('link', { name: 'Report a broken link' }).getAttribute('href');
    const url = new URL(href ?? '');

    return {
        form: url.origin + url.pathname,
        template: url.searchParams.get('template'),
        title: url.searchParams.get('title'),
        description: url.searchParams.get('description'),
    };
}

test.describe('not found', () => {
    for (const path of unknownPaths) {
        test(`answers ${path} with status 404 and the Not found page`, async ({ request }) => {
            const response = await request.get(path);
            const html = await response.text();

            expect(response.status()).toBe(404);
            expect(response.headers()['cache-control']).toBe('no-cache');
            expect(html).toContain(`<title>${title}</title>`);
            expect(html).toContain(heading);
        });
    }

    test('answers a missing file with a plain 404', async ({ request }) => {
        const response = await request.get('/missing.js');

        expect(response.status()).toBe(404);
        expect(await response.text()).not.toContain(heading);
    });

    test.describe('without JavaScript', () => {
        test.use({ javaScriptEnabled: false });

        test('shows the prerendered page and its title', async ({ page }) => {
            const response = await page.goto('/does-not-exist');

            expect(response?.status()).toBe(404);
            await expect(page).toHaveTitle(title);
            await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
        });

        test('shows the actions and the suggestions with their links', async ({ page }) => {
            await page.goto('/does-not-exist');

            await expect(page.getByText('Error 404', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
            await expect(page.getByRole('link', { name: 'Report a broken link' })).toHaveAttribute(
                'href',
                'https://github.com/critsource/critsource/issues/new?template=1-bug.yml',
            );

            const suggestions = page.getByRole('navigation', { name: 'Suggestions' });
            await expect(suggestions.getByRole('link')).toHaveText(['Features', 'Roadmap', 'FAQ']);
            await expect(suggestions.getByRole('link', { name: 'Features' })).toHaveAttribute('href', '/#features');
            await expect(suggestions.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/#faq');
        });
    });

    test.describe('at 320 px', () => {
        test.use({ viewport: { width: 320, height: 640 } });

        test('scrolls sideways for nothing and keeps the buttons 44 px high', async ({ page }) => {
            await page.goto('/does-not-exist');

            const overflow = await page.evaluate<number>(
                'document.documentElement.scrollWidth - document.documentElement.clientWidth',
            );
            expect(overflow).toBeLessThanOrEqual(0);

            for (const name of ['Go to the home page', 'Report a broken link']) {
                const box = await page.getByRole('link', { name }).boundingBox();
                expect(box?.height, name).toBeGreaterThanOrEqual(44);
            }
        });
    });

    test('hydrates the page without errors, and keeps its address and title', async ({ page }) => {
        const path = '/does-not-exist';
        const errors: string[] = [];
        page.on('console', (message) => {
            // Chromium logs "Failed to load resource" for the 404 of the page itself, which the test expects.
            const isDocument = new URL(message.location().url || 'about:blank').pathname === path;
            if ((message.type() === 'error' || message.type() === 'warning') && !isDocument) {
                errors.push(message.text());
            }
        });
        page.on('pageerror', (error) => errors.push(error.message));

        await page.goto(path);

        // Prerendering marks the root element with ng-server-context and ngh, and hydration removes ngh.
        const root = page.locator('dma-root');
        await expect(root).toHaveAttribute('ng-server-context', 'ssg');
        await expect(root).not.toHaveAttribute('ngh');
        await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
        await expect(page).toHaveTitle(title);
        expect(new URL(page.url()).pathname).toBe(path);
        expect(errors).toEqual([]);
    });

    test('links the broken link report to the Bug form with the missing URL once the app boots', async ({ page }) => {
        await page.goto('/does-not-exist');

        const missingUrl = `${new URL(page.url()).origin}/does-not-exist`;

        await expect
            .poll(() => readReport(page))
            .toEqual({
                form: 'https://github.com/critsource/critsource/issues/new',
                template: '1-bug.yml',
                ...reportOf(missingUrl),
            });
    });

    test('leaves the query and the fragment out of the missing URL', async ({ page }) => {
        await page.goto('/a/deeper/path?token=secret#top');

        const missingUrl = `${new URL(page.url()).origin}/a/deeper/path`;

        await expect.poll(() => readReport(page)).toMatchObject(reportOf(missingUrl));
    });
});
