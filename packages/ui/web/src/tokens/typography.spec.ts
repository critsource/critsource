import type { CatalogToken, CatalogValue } from '@critsource/design-tokens/catalog';

import { typographyGroups } from './typography';

/** A token of the Typography page with the given values. */
function token(name: string, values: CatalogValue[] = []): CatalogToken {
    return { name, property: `--${name.replaceAll('.', '-')}`, description: '', page: 'Typography', values };
}

/** A value in some contexts, such as `16px` in `['Mobile', 'Desktop']`. */
function value(size: string, contexts: CatalogValue['contexts'] = []): CatalogValue {
    return { contexts, value: size, css: size };
}

const paths = (groups: [string, unknown][]) => groups.map(([path]) => path);

describe('typographyGroups', () => {
    it('should group the tokens of the Typography page by the path of their style or scale', () => {
        const { styles, scales } = typographyGroups([
            token('typography.body.font-size', [value('16px')]),
            token('typography.body.line-height'),
            token('font.size.md', [value('16px')]),
            { ...token('color.accent.default'), page: 'Colors' },
        ]);

        expect(styles).toEqual([
            [
                'typography.body',
                [
                    expect.objectContaining({ name: 'typography.body.font-size' }),
                    expect.objectContaining({ name: 'typography.body.line-height' }),
                ],
            ],
        ]);
        expect(paths(scales)).toEqual(['font.size']);
    });

    it('should order the styles from the largest font size on desktop to the smallest', () => {
        const { styles } = typographyGroups([
            token('typography.h3.font-size', [value('30px')]),
            token('typography.h1.font-size', [value('34px', ['Mobile', 'Tablet']), value('54px', ['Desktop'])]),
            token('typography.h2.font-size', [value('40px', ['Mobile', 'Desktop']), value('20px', ['Tablet'])]),
        ]);

        expect(paths(styles)).toEqual(['typography.h1', 'typography.h2', 'typography.h3']);
    });

    it('should take the size on desktop when a size on tablet comes before it', () => {
        const { styles } = typographyGroups([
            token('typography.h3.font-size', [value('30px')]),
            token('typography.h2.font-size', [value('20px', ['Tablet']), value('40px', ['Desktop'])]),
        ]);

        expect(paths(styles)).toEqual(['typography.h2', 'typography.h3']);
    });

    it('should take a size that names no viewport as the size on desktop', () => {
        const { styles } = typographyGroups([
            token('typography.h2.font-size', [value('40px', ['Mobile', 'Desktop']), value('20px', ['Tablet'])]),
            token('typography.h1.font-size', [value('54px')]),
        ]);

        expect(paths(styles)).toEqual(['typography.h1', 'typography.h2']);
    });

    it('should order a style without a font size, or without a value for it, last', () => {
        const { styles } = typographyGroups([
            token('typography.none.line-height', [value('20px')]),
            token('typography.empty.font-size'),
            token('typography.body.font-size', [value('16px')]),
        ]);

        expect(paths(styles)[0]).toBe('typography.body');
    });
});
