import { reflectComponentType, type Type, ViewEncapsulation, ɵgetComponentDef as getComponentDef } from '@angular/core';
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
 * Every component that the package exports and that turns encapsulation off. The compiled definition of a component
 * holds its encapsulation and styles, which no public API exposes. The compiler also turns encapsulation off for a
 * component without styles, which has no rules to check.
 */
const UNENCAPSULATED = Object.values(entryPoint).flatMap((value) => {
    if (typeof value !== 'function') {
        return [];
    }

    const component = value as Type<unknown>;
    const definition = getComponentDef(component);

    return definition?.encapsulation === ViewEncapsulation.None && definition.styles.length > 0
        ? [{ selector: selectorOf(component), component, styles: definition.styles }]
        : [];
});

/** Parses CSS in the browser, which writes each selector in the same form whatever the source looks like. */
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

/** Splits a selector list at its top-level commas, so `a, b:is(c, d)` gives `a` and `b:is(c, d)`. */
function splitSelectorList(selectorList: string) {
    const selectors: string[] = [];
    let depth = 0;
    let start = 0;

    for (let index = 0; index < selectorList.length; index++) {
        const character = selectorList.charAt(index);

        if (character === '(' || character === '[') {
            depth++;
        } else if (character === ')' || character === ']') {
            depth--;
        } else if (character === ',' && depth === 0) {
            selectors.push(selectorList.slice(start, index).trim());
            start = index + 1;
        }
    }

    return [...selectors, selectorList.slice(start).trim()];
}

/** Every selector of some CSS, one per complex selector. */
function selectorsOf(css: string) {
    return styleRules(parse(css)).flatMap((rule) => splitSelectorList(rule.selectorText));
}

/**
 * Whether a selector starts with one of the host selectors, so its rules reach nothing outside the host. The host
 * selector has to end where a name ends, so `dma-card` does not cover `dma-cards`.
 */
function startsWithHost(selector: string, hostSelectors: readonly string[]) {
    return hostSelectors.some((host) => selector.startsWith(host) && !/[\w-]/.test(selector.charAt(host.length)));
}

describe('the styles of an unencapsulated component', () => {
    it('should cover each component that turns encapsulation off', () => {
        expect(UNENCAPSULATED.map(({ component }) => component)).toEqual(
            expect.arrayContaining([entryPoint.SectionIntroComponent, ...EXCEPTIONS.keys()]),
        );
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
                    .filter((rule) => !startsWithHost(rule, hostSelectors) && !exceptions.includes(rule)),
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
