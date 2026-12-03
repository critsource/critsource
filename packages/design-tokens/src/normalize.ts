import { isToken, type TokenGroup } from './sets.ts';

/** The DTCG name of each typography property that Penpot exports under its Tokens Studio name. */
export const propertyNames: Readonly<Record<string, string>> = {
    fontFamilies: 'fontFamily',
    fontSizes: 'fontSize',
    fontWeights: 'fontWeight',
    lineHeights: 'lineHeight',
};

/**
 * Prepares the tokens of a tree for Style Dictionary, which reads two parts of Penpot's export differently from how
 * the CSS needs them:
 *
 * - Penpot exports the properties of a typography token under their Tokens Studio names, so Style Dictionary would
 *   expand `typography.h1` into `typography.h1.fontSizes`. The properties get their DTCG names instead.
 * - Penpot exports each font family as a list. Style Dictionary resolves a reference to a list while it expands a
 *   typography token, which would write the font name in place of `var()`. A list of one font becomes that font.
 * - Penpot may export a hex color in uppercase. sd-transforms lowercases a color token, but not the color of a shadow,
 *   which Prettier would then rewrite. The color of each shadow becomes lowercase.
 * @param tree - The token tree to change in place.
 */
export function normalizeTokens(tree: TokenGroup): void {
    for (const node of Object.values(tree)) {
        if (!isToken(node)) {
            normalizeTokens(node);
        } else if (node.$type === 'fontFamilies') {
            node.$value = unwrap(node.$value);
        } else if (node.$type === 'shadow') {
            node.$value = Array.isArray(node.$value) ? node.$value.map(lowercaseColor) : lowercaseColor(node.$value);
        } else if (node.$type === 'typography' && typeof node.$value === 'object' && node.$value !== null) {
            node.$value = Object.fromEntries(
                Object.entries(node.$value).map(([property, value]) => [
                    propertyNames[property] ?? property,
                    property === 'fontFamilies' ? unwrap(value) : value,
                ]),
            );
        }
    }
}

/**
 * Unwraps a list of one value, as Penpot exports each font family.
 * @param value - The value, which may be a list.
 * @returns The single item of a list of one, or the value as it is.
 */
export function unwrap(value: unknown): unknown {
    return Array.isArray(value) && value.length === 1 ? (value[0] as unknown) : value;
}

/**
 * Lowercases a hex color, as sd-transforms writes a color token.
 * @param color - The color, such as `#0F172A12`.
 * @returns The color in lowercase when it is a hex color, or the color as it is.
 */
export function lowercaseHex(color: string): string {
    return color.startsWith('#') ? color.toLowerCase() : color;
}

function lowercaseColor(shadow: unknown) {
    if (typeof shadow !== 'object' || shadow === null || !('color' in shadow) || typeof shadow.color !== 'string') {
        return shadow;
    }
    return { ...shadow, color: lowercaseHex(shadow.color) };
}
