import exported from '../tokens.json' with { type: 'json' };
import { fontStack } from './fonts.ts';
import { propertyNames } from './normalize.ts';
import { pxToRem } from './rem.ts';
import { findSource, isToken, splitSets, type Token, type TokenGroup, type TokenSets } from './sets.ts';

/** A theme of the Color scheme group or of the Viewport group, as the Design system file in Penpot names it. */
export type Context = 'Dark' | 'Light' | 'Mobile' | 'Tablet' | 'Desktop';

/** A page of the Foundations category in Storybook. */
export type Page = 'Colors' | 'Typography' | 'Spacing' | 'Radius' | 'Sizes' | 'Borders and effects' | 'Palette';

/** The value of a token in some contexts. */
export interface CatalogValue {
    /**
     * Where the value applies: in each pair of a theme and a viewport that it lists, with every theme or every viewport
     * when it lists none of that group. A value that applies everywhere lists none.
     */
    contexts: readonly Context[];
    /** The value as Penpot holds it, with its aliases resolved, such as `#BE222A` or `120px`. */
    value: string;
    /** The path of the token that the value references, such as `color.red.52`, when it is an alias. */
    alias?: string;
    /** The value in rem, for a size that `tokens.css` writes in rem. */
    rem?: string;
    /** The value as `tokens.css` declares it, such as `var(--color-red-52)`. */
    css: string;
}

/** A custom property of `tokens.css`, with the token it comes from. */
export interface CatalogToken {
    /** The path of the token in kebab case, such as `color.accent.default` or `typography.h1.font-size`. */
    name: string;
    /** The custom property, such as `--color-accent-default`. */
    property: string;
    /** The description from Penpot, or an empty string. A typography property takes that of its typography token. */
    description: string;
    /** The page that documents the token, or `undefined` when its group has none. */
    page: Page | undefined;
    /** One value for each set of contexts where the value differs, Dark before Light and Mobile before Desktop. */
    values: readonly CatalogValue[];
}

const themes: readonly Context[] = ['Dark', 'Light'];
const viewports: readonly Context[] = ['Mobile', 'Tablet', 'Desktop'];

/**
 * The sets that apply in each theme and viewport, topmost first, as the rules of `tokens.css` cascade. Light overrides
 * Dark, and at desktop widths both the tablet and the desktop rule apply, as `blocks` in `build.ts` writes them.
 */
const layers: Readonly<Record<Context, readonly string[]>> = {
    Dark: ['color/dark'],
    Light: ['color/light', 'color/dark'],
    Mobile: ['viewport/mobile'],
    Tablet: ['viewport/tablet', 'viewport/mobile'],
    Desktop: ['viewport/desktop', 'viewport/tablet', 'viewport/mobile'],
};

/**
 * The order in which the catalog lists the tokens: the sets that apply everywhere first, then the themes, then the
 * viewports.
 */
const setOrder = [
    'primitives',
    'base',
    'color/dark',
    'color/light',
    'viewport/mobile',
    'viewport/tablet',
    'viewport/desktop',
];

/** The page of each group of tokens outside `primitives`, keyed by the first segment of their path. */
const pageOfGroup: Readonly<Record<string, Page>> = {
    'color': 'Colors',
    'typography': 'Typography',
    'font': 'Typography',
    'letter-spacing': 'Typography',
    'text-case': 'Typography',
    'space': 'Spacing',
    'radius': 'Radius',
    'size': 'Sizes',
    'border-width': 'Borders and effects',
    'focus': 'Borders and effects',
    'opacity': 'Borders and effects',
    'shadow': 'Borders and effects',
};

/** The Tokens Studio types whose sizes `tokens.css` writes in rem. Border widths keep their px. */
const remTypes = new Set(['dimension', 'spacing', 'sizing', 'borderRadius', 'letterSpacing', 'fontSizes']);

/**
 * Lists the custom properties that `build.ts` writes for a token export, with the value of each in every theme and
 * viewport. It reimplements the rules of the build, since Style Dictionary runs in Node.js only, and the spec keeps the
 * two in step.
 * @param tokenExport - The parsed contents of `tokens.json`.
 * @returns The tokens in the order of their sets, with each typography token split into its properties.
 */
export function buildCatalog(tokenExport: Readonly<Record<string, unknown>>): CatalogToken[] {
    const sets = splitSets(tokenExport);
    const listed = new Set<string>();
    const catalog: CatalogToken[] = [];

    for (const setName of setOrder) {
        for (const path of tokenPaths(sets.get(setName) ?? {})) {
            const name = path.join('.');

            if (!listed.has(name)) {
                listed.add(name);
                catalog.push(...catalogEntries(sets, path, setName));
            }
        }
    }
    return catalog;
}

/** Every token of `tokens.json`, as `buildCatalog` lists it. */
export const catalog: readonly CatalogToken[] = buildCatalog(exported);

function tokenPaths(tree: TokenGroup, path: readonly string[] = []): string[][] {
    return Object.entries(tree).flatMap(([key, node]) =>
        isToken(node) ? [[...path, key]] : tokenPaths(node, [...path, key]),
    );
}

/**
 * Lists the custom properties of a token: one for most tokens, and one per property for a typography token.
 * @param sets - The sets of the export.
 * @param path - The path of the token.
 * @param setName - The first set in `setOrder` that holds the token.
 * @returns The entries of the token.
 */
function catalogEntries(sets: TokenSets, path: readonly string[], setName: string): CatalogToken[] {
    const page = setName === 'primitives' ? 'Palette' : pageOfGroup[path[0] ?? ''];
    const description = descriptionOf(sets, path);
    const token = findToken(sets, setOrder, path);

    if (token?.$type !== 'typography') {
        return [entry(sets, path, description, page, (lookUp) => valueOf(lookUp(path), lookUp))];
    }
    // Penpot names each property of a typography token after the Tokens Studio type of its value, such as fontSizes,
    // while the custom property takes its DTCG name, such as font-size.
    return Object.keys(token.$value as object).map((property) =>
        entry(sets, [...path, propertyNames[property] ?? property], description, page, (lookUp) => {
            const value = (lookUp(path)?.$value as Record<string, unknown> | undefined)?.[property];

            return value === undefined ? undefined : resolve(value, property, lookUp);
        }),
    );
}

/** Finds a token in the sets of one theme and viewport. */
type LookUp = (path: readonly string[]) => Token | undefined;

/** The resolved value of a token, without the contexts it applies in. */
type Resolved = Omit<CatalogValue, 'contexts'>;

function entry(
    sets: TokenSets,
    path: readonly string[],
    description: string,
    page: Page | undefined,
    resolveIn: (lookUp: LookUp) => Resolved | undefined,
): CatalogToken {
    // Each pair of a theme and a viewport resolves the token against the sets that apply there.
    const resolved = new Map<string, Resolved | undefined>();

    for (const theme of themes) {
        for (const viewport of viewports) {
            const names = [...layers[viewport], ...layers[theme], 'base', 'primitives'];

            resolved.set(
                pairKey(theme, viewport),
                resolveIn((tokenPath) => findToken(sets, names, tokenPath)),
            );
        }
    }
    const kebabPath = path.map(kebab);

    return {
        name: kebabPath.join('.'),
        property: `--${kebabPath.join('-')}`,
        description,
        page,
        values: collapse(resolved),
    };
}

/**
 * Merges the pairs of a theme and a viewport that share a value into as few values as their contexts can name: one
 * value when every pair agrees, one per theme or per viewport when only that group changes the value, and one per
 * theme and group of viewports otherwise. A pair where the token is missing gets no value.
 * @param resolved - The value in each pair, keyed by `pairKey`.
 * @returns The values with their contexts.
 */
function collapse(resolved: ReadonlyMap<string, Resolved | undefined>): CatalogValue[] {
    const at = (theme: Context, viewport: Context) => resolved.get(pairKey(theme, viewport));
    const sameIn = (pairs: readonly (readonly [Context, Context])[]) =>
        new Set(pairs.map(([theme, viewport]) => JSON.stringify(at(theme, viewport)))).size === 1;
    const everyViewport = (theme: Context) => viewports.map((viewport) => [theme, viewport] as const);
    const everyTheme = (viewport: Context) => themes.map((theme) => [theme, viewport] as const);

    if (sameIn(themes.flatMap(everyViewport))) {
        return withContexts([], at('Dark', 'Mobile'));
    }
    if (themes.every((theme) => sameIn(everyViewport(theme)))) {
        return group(themes, (theme) => at(theme, 'Mobile')).flatMap(([contexts, value]) =>
            withContexts(contexts, value),
        );
    }
    if (viewports.every((viewport) => sameIn(everyTheme(viewport)))) {
        return group(viewports, (viewport) => at('Dark', viewport)).flatMap(([contexts, value]) =>
            withContexts(contexts, value),
        );
    }
    return themes.flatMap((theme) =>
        group(viewports, (viewport) => at(theme, viewport)).flatMap(([contexts, value]) =>
            withContexts([theme, ...contexts], value),
        ),
    );
}

function group(contexts: readonly Context[], valueIn: (context: Context) => Resolved | undefined) {
    const groups = new Map<string, [Context[], Resolved | undefined]>();

    for (const context of contexts) {
        const value = valueIn(context);
        const key = JSON.stringify(value);

        groups.set(key, [[...(groups.get(key)?.[0] ?? []), context], value]);
    }
    return [...groups.values()];
}

function withContexts(contexts: readonly Context[], value: Resolved | undefined): CatalogValue[] {
    return value === undefined ? [] : [{ contexts, ...value }];
}

function pairKey(theme: Context, viewport: Context) {
    return `${theme} ${viewport}`;
}

function findToken(sets: TokenSets, names: readonly string[], path: readonly string[]): Token | undefined {
    const source = findSource(sets, names, path);

    // A shorter path means the sets hold a token above the path, such as the typography token of one of its properties.
    if (source?.path.length !== path.length) {
        return undefined;
    }
    let node: TokenGroup | Token | undefined = sets.get(source.set);

    for (const segment of path) {
        node = node === undefined || isToken(node) ? undefined : node[segment];
    }
    return node !== undefined && isToken(node) ? node : undefined;
}

function descriptionOf(sets: TokenSets, path: readonly string[]) {
    for (const setName of setOrder) {
        const description = findToken(sets, [setName], path)?.$description;

        if (description) {
            return description;
        }
    }
    return '';
}

function valueOf(token: Token | undefined, lookUp: LookUp): Resolved | undefined {
    return token === undefined ? undefined : resolve(token.$value, token.$type, lookUp);
}

/**
 * Resolves a value of a token the way the build writes it.
 * @param value - The value, which may be an alias such as `{color.red.52}`.
 * @param type - The Tokens Studio type of the token that holds the value.
 * @param lookUp - Finds the token that an alias references, in the sets of the current theme and viewport.
 * @returns The value as Penpot holds it, the alias, the size in rem, and the CSS value.
 */
function resolve(value: unknown, type: string, lookUp: LookUp): Resolved | undefined {
    // Penpot exports each font family as a list, which may hold one alias.
    const single: unknown = Array.isArray(value) && value.length === 1 ? value[0] : value;
    const reference = typeof single === 'string' ? /^\{([^{}]+)\}$/.exec(single)?.[1] : undefined;

    if (reference !== undefined) {
        const path = reference.split('.');
        const target = valueOf(lookUp(path), lookUp);

        if (target === undefined) {
            return undefined;
        }
        return { ...target, alias: reference, css: `var(--${path.map(kebab).join('-')})` };
    }
    if (type === 'shadow') {
        const shadows = [value].flat() as Record<string, unknown>[];

        // The build lowercases the color of a shadow, as normalize.ts describes.
        return {
            value: shadows.map((shadow) => formatShadow(shadow)).join(', '),
            css: shadows.map((shadow) => formatShadow(shadow, lowercaseHex)).join(', '),
        };
    }
    const text = [value].flat().map(String).join(', ');

    if (type === 'fontFamilies') {
        return { value: text, css: fontStack(text) };
    }
    if (type === 'color') {
        return { value: text, css: lowercaseHex(text) };
    }
    const rem = remTypes.has(type) ? pxToRem(text) : text;

    return rem === text ? { value: text, css: text } : { value: text, rem, css: rem };
}

function formatShadow(
    { offsetX, offsetY, blur, spread, color, inset }: Record<string, unknown>,
    formatColor = (text: string) => text,
) {
    return `${inset === true ? 'inset ' : ''}${[offsetX, offsetY, blur, spread].map(String).join(' ')} ${formatColor(String(color))}`;
}

function lowercaseHex(color: string) {
    return color.startsWith('#') ? color.toLowerCase() : color;
}

function kebab(segment: string) {
    return segment.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase();
}
