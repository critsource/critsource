import type { CatalogToken } from '@critsource/design-tokens/catalog';

/**
 * Splits the tokens of the Typography page into text styles and scales, each grouped by the path of its token.
 * @param catalog - The tokens of `tokens.json`, as `@critsource/design-tokens/catalog` lists them.
 * @returns The text styles, from the largest font size on desktop to the smallest, and the scales in catalog order.
 */
export function typographyGroups(catalog: readonly CatalogToken[]) {
    const groups = Map.groupBy(
        catalog.filter(({ page }) => page === 'Typography'),
        ({ name }) => name.split('.').slice(0, -1).join('.'),
    );
    const styles = [...groups]
        .filter(([path]) => path.startsWith('typography.'))
        .sort(([, a], [, b]) => desktopFontSize(b) - desktopFontSize(a));
    const scales = [...groups].filter(([path]) => !path.startsWith('typography.'));

    return { styles, scales };
}

/**
 * Reads the font size of a text style on desktop, from the value that lists `Desktop` or names no viewport.
 * @returns The size in px, or 0 when the style has no font size, so it sorts last.
 */
function desktopFontSize(tokens: readonly CatalogToken[]) {
    const value = tokens
        .find(({ name }) => name.endsWith('.font-size'))
        ?.values.find(
            ({ contexts }) =>
                contexts.includes('Desktop') ||
                !contexts.some((context) => context === 'Mobile' || context === 'Tablet'),
        )?.value;

    return value === undefined ? 0 : parseFloat(value);
}
