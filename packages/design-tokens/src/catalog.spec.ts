import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { buildCatalog, catalog, type CatalogToken, type Context } from './catalog.ts';

const exported = {
    'primitives': {
        color: {
            neutral: {
                19: { $value: '#101419', $type: 'color', $description: 'oklch(0.19 0.012 248)' },
                94: { $value: '#E8ECEF', $type: 'color' },
            },
        },
    },
    'color/dark': {
        color: {
            foreground: { default: { $value: '{color.neutral.94}', $type: 'color' } },
            border: { strong: { $value: '{color.foreground.default}', $type: 'color' } },
        },
        shadow: {
            raised: {
                $value: [
                    { offsetX: '0px', offsetY: '1px', blur: '3px', spread: '0px', color: '#00000047', inset: false },
                ],
                $type: 'shadow',
            },
        },
        gap: { $value: '{space.mobile}', $type: 'spacing' },
    },
    'color/light': {
        color: { foreground: { default: { $value: '{color.neutral.19}', $type: 'color' } } },
        shadow: {
            raised: {
                $value: [
                    { offsetX: '0px', offsetY: '2px', blur: '4px', spread: '0px', color: '#0F172A12', inset: true },
                    { offsetX: '0px', offsetY: '1px', blur: '2px', spread: '0px', color: '#0F172A0D', inset: false },
                ],
                $type: 'shadow',
            },
        },
        gap: { $value: '{space.wide}', $type: 'spacing' },
        opacity: { glow: { $value: '0.3', $type: 'opacity' } },
    },
    'base': {
        'space': { 16: { $value: '16px', $type: 'spacing', $description: 'A step of the scale' } },
        'size': { half: { $value: '50%', $type: 'sizing' } },
        'radius': { sm: { $value: '8px', $type: 'borderRadius' } },
        'border-width': { default: { $value: '1px', $type: 'borderWidth' } },
        'focus': { offset: { $value: '2px', $type: 'dimension' } },
        'font': {
            family: { heading: { $value: ['Manrope'], $type: 'fontFamilies' } },
            weight: { extrabold: { $value: '800', $type: 'fontWeights' } },
        },
        'letter-spacing': { none: { $value: '0px', $type: 'letterSpacing' } },
        'text-case': { upper: { $value: 'uppercase', $type: 'textCase' } },
        'typography': {
            h1: {
                $value: {
                    fontFamilies: ['{font.family.heading}'],
                    fontSizes: '{font.size.h1}',
                    fontWeights: '{font.weight.extrabold}',
                    letterSpacing: '{letter-spacing.none}',
                    lineHeights: '1.12',
                },
                $type: 'typography',
                $description: 'Page title, one per page',
            },
        },
        'z-index': { menu: { $value: '10', $type: 'number' } },
    },
    'viewport/mobile': {
        font: { size: { h1: { $value: '34px', $type: 'fontSizes' } } },
        space: {
            'page-inline': { $value: '{space.16}', $type: 'spacing' },
            'mobile': { $value: '8px', $type: 'spacing' },
            'wide': { $value: '12px', $type: 'spacing' },
        },
    },
    'viewport/tablet': {
        space: { 'page-inline': { $value: '48px', $type: 'spacing' } },
    },
    'viewport/desktop': {
        font: { size: { h1: { $value: '54px', $type: 'fontSizes' } } },
        space: { mobile: { $value: '16px', $type: 'spacing' }, wide: { $value: '24px', $type: 'spacing' } },
    },
    '$themes': [],
    '$metadata': { activeThemes: [], activeSets: [] },
};

function findEntry(entries: readonly CatalogToken[], name: string) {
    const entry = entries.find((candidate) => candidate.name === name);

    if (entry === undefined) {
        throw new Error(`The catalog has no token ${name}.`);
    }
    return entry;
}

const themes = ['Dark', 'Light'] as const;
const viewports = ['Mobile', 'Tablet', 'Desktop'] as const;

/** The rules of tokens.css that apply in each pair of a theme and a viewport, in the order they cascade. */
function rulesIn(theme: Context, viewport: Context) {
    return [
        'primitives, base',
        'color/dark',
        'viewport/mobile',
        ...(theme === 'Light' ? ['color/light'] : []),
        ...(viewport === 'Mobile' ? [] : ['viewport/tablet']),
        ...(viewport === 'Desktop' ? ['viewport/desktop'] : []),
    ];
}

/**
 * Reads the declarations of each rule of the generated CSS, keyed by the sets that its comment names.
 * @param css - The contents of `tokens.css`.
 * @returns The custom properties of each rule with their values.
 */
function readRules(css: string) {
    const rules = new Map<string, Map<string, string>>();
    let declarations = new Map<string, string>();

    for (const line of css.split('\n')) {
        const sets = /^\/\* (.+) \*\/$/.exec(line)?.[1];
        const declaration = /^\s*(--[\w-]+): (.+);$/.exec(line);

        if (sets !== undefined && !sets.startsWith('Generated')) {
            declarations = rules.get(sets) ?? new Map<string, string>();
            rules.set(sets, declarations);
        } else if (declaration !== null) {
            declarations.set(declaration[1] ?? '', declaration[2] ?? '');
        }
    }
    return rules;
}

/** The CSS value of each token of the catalog in one pair of a theme and a viewport. */
function catalogIn(entries: readonly CatalogToken[], theme: Context, viewport: Context) {
    const values = new Map<string, string>();

    for (const entry of entries) {
        const value = entry.values.find(({ contexts }) => {
            const listsTheme = contexts.some((context) => themes.some((candidate) => candidate === context));
            const listsViewport = contexts.some((context) => viewports.some((candidate) => candidate === context));

            return (!listsTheme || contexts.includes(theme)) && (!listsViewport || contexts.includes(viewport));
        });

        if (value !== undefined) {
            values.set(entry.property, value.css);
        }
    }
    return values;
}

describe('catalog', () => {
    describe.each(themes.flatMap((theme) => viewports.map((viewport) => [theme, viewport] as const)))(
        'in %s and %s',
        (theme, viewport) => {
            it('declares each custom property of tokens.css with the value that tokens.css gives it', async () => {
                const css = await readFile(join(import.meta.dirname, '..', 'css', 'tokens.css'), 'utf8');
                const rules = readRules(css);
                const cascaded = new Map<string, string>();

                for (const sets of rulesIn(theme, viewport)) {
                    for (const [property, value] of rules.get(sets) ?? []) {
                        cascaded.set(property, value);
                    }
                }
                expect(Object.fromEntries(catalogIn(catalog, theme, viewport))).toEqual(Object.fromEntries(cascaded));
            });
        },
    );

    it('puts every token on a page', () => {
        expect(catalog.filter(({ page }) => page === undefined).map(({ name }) => name)).toEqual([]);
    });
});

describe('buildCatalog', () => {
    const entries = buildCatalog(exported);

    it('names each token after its path in kebab case', () => {
        const entry = findEntry(entries, 'color.border.strong');

        expect(entry.property).toBe('--color-border-strong');
    });

    it('lists the sets that apply everywhere first, then the themes, then the viewports', () => {
        expect(entries.map(({ name }) => name.split('.')[0])).toEqual([
            ...['color', 'color', 'space', 'size', 'radius', 'border-width', 'focus', 'font', 'font', 'letter-spacing'],
            ...['text-case'],
            ...['typography', 'typography', 'typography', 'typography', 'typography', 'z-index'],
            ...['color', 'color', 'shadow', 'gap', 'opacity', 'font', 'space', 'space', 'space'],
        ]);
    });

    it('keeps the description from Penpot, and an empty one when Penpot has none', () => {
        expect(findEntry(entries, 'color.neutral.19').description).toBe('oklch(0.19 0.012 248)');
        expect(findEntry(entries, 'color.neutral.94').description).toBe('');
    });

    it('puts the primitives on Palette and the other tokens on the page of their group', () => {
        expect(findEntry(entries, 'color.neutral.19').page).toBe('Palette');
        expect(findEntry(entries, 'color.border.strong').page).toBe('Colors');
        expect(findEntry(entries, 'typography.h1.font-size').page).toBe('Typography');
        expect(findEntry(entries, 'font.family.heading').page).toBe('Typography');
        expect(findEntry(entries, 'letter-spacing.none').page).toBe('Typography');
        expect(findEntry(entries, 'text-case.upper').page).toBe('Typography');
        expect(findEntry(entries, 'space.page-inline').page).toBe('Spacing');
        expect(findEntry(entries, 'radius.sm').page).toBe('Radius');
        expect(findEntry(entries, 'size.half').page).toBe('Sizes');
        expect(findEntry(entries, 'border-width.default').page).toBe('Borders and effects');
        expect(findEntry(entries, 'focus.offset').page).toBe('Borders and effects');
        expect(findEntry(entries, 'opacity.glow').page).toBe('Borders and effects');
        expect(findEntry(entries, 'shadow.raised').page).toBe('Borders and effects');
    });

    it('leaves a token of a group without a page off every page', () => {
        expect(findEntry(entries, 'z-index.menu').page).toBeUndefined();
    });

    it('gives a token one value when it is the same everywhere', () => {
        expect(findEntry(entries, 'color.neutral.94').values).toEqual([
            { contexts: [], value: '#E8ECEF', css: '#e8ecef' },
        ]);
    });

    it('resolves an alias through every token it references, and keeps the one it names', () => {
        expect(findEntry(entries, 'color.border.strong').values).toEqual([
            {
                contexts: ['Dark'],
                value: '#E8ECEF',
                alias: 'color.foreground.default',
                css: 'var(--color-foreground-default)',
            },
            {
                contexts: ['Light'],
                value: '#101419',
                alias: 'color.foreground.default',
                css: 'var(--color-foreground-default)',
            },
        ]);
    });

    it('gives Tablet and Desktop the value of viewport/tablet when viewport/desktop leaves the token out', () => {
        expect(findEntry(entries, 'space.page-inline').values).toEqual([
            { contexts: ['Mobile'], value: '16px', alias: 'space.16', rem: '1rem', css: 'var(--space-16)' },
            { contexts: ['Tablet', 'Desktop'], value: '48px', rem: '3rem', css: '3rem' },
        ]);
    });

    it('splits a value by theme and viewport when both change it', () => {
        expect(findEntry(entries, 'gap').values).toEqual([
            {
                contexts: ['Dark', 'Mobile', 'Tablet'],
                value: '8px',
                alias: 'space.mobile',
                rem: '0.5rem',
                css: 'var(--space-mobile)',
            },
            {
                contexts: ['Dark', 'Desktop'],
                value: '16px',
                alias: 'space.mobile',
                rem: '1rem',
                css: 'var(--space-mobile)',
            },
            {
                contexts: ['Light', 'Mobile', 'Tablet'],
                value: '12px',
                alias: 'space.wide',
                rem: '0.75rem',
                css: 'var(--space-wide)',
            },
            {
                contexts: ['Light', 'Desktop'],
                value: '24px',
                alias: 'space.wide',
                rem: '1.5rem',
                css: 'var(--space-wide)',
            },
        ]);
    });

    it('gives a token that only some sets hold a value in their contexts only', () => {
        expect(findEntry(entries, 'opacity.glow').values).toEqual([{ contexts: ['Light'], value: '0.3', css: '0.3' }]);
    });

    it('keeps the px of a border width, and the unit of a size that is not in px', () => {
        expect(findEntry(entries, 'border-width.default').values).toEqual([{ contexts: [], value: '1px', css: '1px' }]);
        expect(findEntry(entries, 'size.half').values).toEqual([{ contexts: [], value: '50%', css: '50%' }]);
    });

    it('writes 0 px as 0', () => {
        expect(findEntry(entries, 'letter-spacing.none').values).toEqual([
            { contexts: [], value: '0px', rem: '0', css: '0' },
        ]);
    });

    it('splits a typography token into one token per property, with the description of the typography token', () => {
        const properties = entries.filter(({ name }) => name.startsWith('typography.h1.'));

        expect(properties.map(({ property }) => property)).toEqual([
            '--typography-h1-font-family',
            '--typography-h1-font-size',
            '--typography-h1-font-weight',
            '--typography-h1-letter-spacing',
            '--typography-h1-line-height',
        ]);
        expect(new Set(properties.map(({ description }) => description))).toEqual(
            new Set(['Page title, one per page']),
        );
    });

    it('resolves the properties of a typography token in each viewport', () => {
        expect(findEntry(entries, 'typography.h1.font-size').values).toEqual([
            {
                contexts: ['Mobile', 'Tablet'],
                value: '34px',
                alias: 'font.size.h1',
                rem: '2.125rem',
                css: 'var(--font-size-h1)',
            },
            {
                contexts: ['Desktop'],
                value: '54px',
                alias: 'font.size.h1',
                rem: '3.375rem',
                css: 'var(--font-size-h1)',
            },
        ]);
        expect(findEntry(entries, 'typography.h1.line-height').values).toEqual([
            { contexts: [], value: '1.12', css: '1.12' },
        ]);
    });

    it('writes a font family as its stack, and an alias to it as the alias', () => {
        expect(findEntry(entries, 'font.family.heading').values).toEqual([
            { contexts: [], value: 'Manrope', css: "'Manrope', 'Manrope Fallback', sans-serif" },
        ]);
        expect(findEntry(entries, 'typography.h1.font-family').values).toEqual([
            { contexts: [], value: 'Manrope', alias: 'font.family.heading', css: 'var(--font-family-heading)' },
        ]);
    });

    it('writes a shadow as one value, with its layers joined by commas and its color in lowercase in the CSS only', () => {
        expect(findEntry(entries, 'shadow.raised').values).toEqual([
            { contexts: ['Dark'], value: '0px 1px 3px 0px #00000047', css: '0px 1px 3px 0px #00000047' },
            {
                contexts: ['Light'],
                value: 'inset 0px 2px 4px 0px #0F172A12, 0px 1px 2px 0px #0F172A0D',
                css: 'inset 0px 2px 4px 0px #0f172a12, 0px 1px 2px 0px #0f172a0d',
            },
        ]);
    });
});
