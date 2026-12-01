import { reflectComponentType, type Type, ViewEncapsulation, ɵgetComponentDef as getComponentDef } from '@angular/core';
import { ThemeOptionComponent } from './components/theme-picker/theme-option.component';
import * as entryPoint from './index';

/**
 * The selectors of unencapsulated components that leave their host, by component. A rule that must style something
 * outside its component goes here, with the reason it must.
 */
const EXCEPTIONS = new Map<Type<unknown>, readonly string[]>([
    // The page behind the open menu stops scrolling.
    [entryPoint.MobileMenuComponent, [':root:has(dialog[dma-mobile-menu]:modal)']],
    // The heading that a link of the nav moved focus to draws a focus ring, wherever it is on the page.
    [entryPoint.OnThisPageComponent, ['[data-dma-on-this-page-target]:focus-visible']],
    // The target that the link moved focus to, such as `<main>`, draws a focus ring.
    [entryPoint.SkipLinkComponent, ['[data-dma-skip-target]:focus']],
]);

/** The selector of a component, as its decorator sets it. */
function selectorOf(component: Type<unknown>) {
    const mirror = reflectComponentType(component);

    if (mirror === null) {
        throw new Error(`${component.name} is not a component`);
    }

    return mirror.selector;
}

/**
 * A component and every component that its template uses, however deep, so a component that the package uses but
 * doesn't export, such as Theme option inside Theme picker, is checked as well. A component that a template uses only
 * inside a `@defer` block is left out, since the compiled definition doesn't list it among its dependencies.
 */
function withDependencies(component: Type<unknown>, found = new Set<Type<unknown>>()) {
    const definition = getComponentDef(component);

    if (definition === null || found.has(component)) {
        return found;
    }

    found.add(component);

    const dependencies =
        typeof definition.dependencies === 'function' ? definition.dependencies() : (definition.dependencies ?? []);

    for (const dependency of dependencies) {
        withDependencies(dependency as Type<unknown>, found);
    }

    return found;
}

/** Every component that the package exports or that one of those uses outside a `@defer` block. */
const COMPONENTS = new Set(
    Object.values(entryPoint).flatMap((value) =>
        typeof value === 'function' ? [...withDependencies(value as Type<unknown>)] : [],
    ),
);

/**
 * Every component of the package that turns encapsulation off. The compiled definition of a component holds its
 * encapsulation, styles, and dependencies, which no public API exposes. The compiler also turns encapsulation off for a
 * component without styles, which has no rules to check.
 */
const UNENCAPSULATED = [...COMPONENTS].flatMap((component) => {
    const definition = getComponentDef(component);

    return definition?.encapsulation === ViewEncapsulation.None && definition.styles.length > 0
        ? [{ selector: selectorOf(component), component, styles: definition.styles }]
        : [];
});

/**
 * Parses CSS in the browser, which writes each selector in the same form whatever the source looks like. It drops a rule
 * whose selector this browser can't parse, such as one on `::-moz-range-thumb`, so the spec doesn't check that rule.
 */
function parse(css: string) {
    const sheet = new CSSStyleSheet();

    sheet.replaceSync(css);

    return sheet.cssRules;
}

/** The style rules of a list of rules, including those inside at-rules such as `@media` and `@container`. */
function styleRules(rules: CSSRuleList): CSSStyleRule[] {
    return [...rules].flatMap((rule) => {
        if (rule instanceof CSSStyleRule) {
            return [rule];
        }

        return rule instanceof CSSGroupingRule ? styleRules(rule.cssRules) : [];
    });
}

/** The indexes of a character in a selector outside parentheses and brackets, so `,` skips the comma in `:is(c, d)`. */
function topLevelIndexesOf(selector: string, target: string) {
    const indexes: number[] = [];
    let depth = 0;

    for (let index = 0; index < selector.length; index++) {
        const character = selector.charAt(index);

        if (character === '(' || character === '[') {
            depth++;
        } else if (character === ')' || character === ']') {
            depth--;
        } else if (character === target && depth === 0) {
            indexes.push(index);
        }
    }

    return indexes;
}

/** Splits a selector list at its top-level commas, so `a, b:is(c, d)` gives `a` and `b:is(c, d)`. */
function splitSelectorList(selectorList: string) {
    const commas = topLevelIndexesOf(selectorList, ',');

    // Each selector runs from after a comma, or the start, to the next comma, or the end.
    return [-1, ...commas].map((comma, index) => selectorList.slice(comma + 1, commas[index]).trim());
}

/** Every selector of some CSS, one per complex selector. */
function selectorsOf(css: string) {
    return styleRules(parse(css)).flatMap((rule) => splitSelectorList(rule.selectorText));
}

/**
 * Whether a selector starts with one of the host selectors, so its rules reach nothing outside the host. The host
 * selector has to end where a name ends, so `dma-card` does not cover `dma-cards`. The browser writes a space around
 * each combinator, and the first one after the host can't be `+` or `~`, which reach the siblings of the host.
 */
function startsWithHost(selector: string, hostSelectors: readonly string[]) {
    return hostSelectors.some((host) => {
        if (!selector.startsWith(host) || /[\w-]/.test(selector.charAt(host.length))) {
            return false;
        }

        const rest = selector.slice(host.length);
        const [space] = topLevelIndexesOf(rest, ' ');

        return space === undefined || !['+', '~'].includes(rest.charAt(space + 1));
    });
}

describe('the styles of an unencapsulated component', () => {
    it('should cover each component that turns encapsulation off', () => {
        expect(UNENCAPSULATED.map(({ component }) => component)).toEqual(
            expect.arrayContaining([entryPoint.SectionIntroComponent, ...EXCEPTIONS.keys()]),
        );
    });

    it('should reach the components that the exported ones use', () => {
        expect(COMPONENTS).toContain(ThemeOptionComponent);
    });

    it.each(UNENCAPSULATED)(
        'of $selector should start every selector with its host selector',
        ({ selector, component, styles }) => {
            // Parsed like the styles, so both are in the form that the browser writes them.
            const hostSelectors = selectorsOf(`${selector} {}`);
            const exceptions = EXCEPTIONS.get(component) ?? [];

            expect(
                styles
                    .flatMap(selectorsOf)
                    .filter(
                        (complexSelector) =>
                            !startsWithHost(complexSelector, hostSelectors) && !exceptions.includes(complexSelector),
                    ),
            ).toEqual([]);
        },
    );

    it.each(
        [...EXCEPTIONS].map(([component, exceptions]) => ({ selector: selectorOf(component), component, exceptions })),
    )('of $selector should still hold each of its exceptions', ({ component, exceptions }) => {
        const styles = UNENCAPSULATED.find((entry) => entry.component === component)?.styles ?? [];

        expect(styles.flatMap(selectorsOf)).toEqual(expect.arrayContaining([...exceptions]));
    });
});
