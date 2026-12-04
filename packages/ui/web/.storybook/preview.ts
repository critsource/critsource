import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/angular-vite';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

/** The value of `data-theme` on `<html>` for each option of the theme toolbar, as the Theme picker of the app sets it. */
const themes: Record<string, string> = { Dark: 'dark', Light: 'light' };
const defaultTheme = 'Dark';

// The decorator below runs only when a story renders, so for a docs page without stories, such as Foundations/Colors,
// the preview sets data-theme from the theme global itself: SET_GLOBALS carries the global when the preview loads, and
// GLOBALS_UPDATED each time the toolbar changes it. The global stays empty until the URL or the toolbar sets it.
const channel = addons.getChannel();

channel.on(SET_GLOBALS, followThemeToolbar);
channel.on(GLOBALS_UPDATED, followThemeToolbar);

function followThemeToolbar({ globals }: { globals: Record<string, unknown> }) {
    const selected = globals['theme'];
    const theme = typeof selected === 'string' && selected in themes ? selected : defaultTheme;

    document.documentElement.dataset['theme'] = themes[theme];
}

export default {
    decorators: [
        // Sets data-theme on <html>, as the Theme picker of the app does, so a story shows the Dark or Light tokens.
        // The viewport control switches Mobile, Tablet, and Desktop.
        withThemeByDataAttribute({ themes, defaultTheme }),
    ],
    parameters: {
        options: {
            // Lists the token pages of Foundations first, then the categories of the Penpot Component inventory in its
            // order, from the smallest pieces up.
            storySort: {
                order: [
                    'Foundations',
                    ['Colors', 'Typography', 'Spacing', 'Radius', 'Sizes', 'Borders and effects', 'Palette'],
                    'Elements',
                    'Patterns',
                    'Regions',
                ],
            },
        },
    },
} satisfies Preview;
