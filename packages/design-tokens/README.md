# Design tokens

The design tokens of Critsource, which the [design system](../../docs/design.md) in Penpot holds: the colors, sizes, type, and shadows that every component and theme reads. [ADR 0001](../../docs/adr/0001-ui-and-token-packages.md) records why the tokens live in a package of their own.

`tokens.json` is the single-file token export of the Design system file, committed as Penpot writes it. Change a token in Penpot and export it again, as [Design tokens](../../docs/design.md#design-tokens) describes, rather than editing the file. [`src/fonts.ts`](src/fonts.ts) configures the fonts, and [`src/breakpoints.ts`](src/breakpoints.ts) the narrow, tablet, and desktop breakpoints. The [`build`](#tasks) task generates the files that the package exports from these three. [ADR 0006](../../docs/adr/0006-design-token-pipeline.md) records how the pipeline works and why, [ADR 0008](../../docs/adr/0008-theme-mapping.md) and [ADR 0014](../../docs/adr/0014-tablet-page-margin.md) how the themes switch, and [ADR 0010](../../docs/adr/0010-font-loading.md) how the app loads its fonts.

## Using the package

Add the package to the `dependencies` of a project. It exports the seven files below. `build` generates the CSS files and `breakpoints.scss`, and the repository commits them, so a project reads them without running the task. `typography.scss`, `narrow-bar.scss`, and the catalog are written by hand:

| Export                                       | Holds                                                                                                            |
|:---------------------------------------------|:-----------------------------------------------------------------------------------------------------------------|
| `@critsource/design-tokens/tokens.css`       | The CSS custom properties of the tokens, as [The CSS](#the-css) describes.                                       |
| `@critsource/design-tokens/fonts.css`        | The `@font-face` rules of the fonts, as [The fonts](#the-fonts) describes.                                       |
| `@critsource/design-tokens/breakpoints.scss` | The breakpoints, as the Sass variables `$breakpoint-narrow`, `$breakpoint-tablet`, and `$breakpoint-desktop`.    |
| `@critsource/design-tokens/breakpoints`      | The breakpoints, as the constants `narrowBreakpoint`, `tabletBreakpoint`, and `desktopBreakpoint`, for a script. |
| `@critsource/design-tokens/typography.scss`  | The `typography($name)` mixin, as [The Sass](#the-sass) describes.                                               |
| `@critsource/design-tokens/narrow-bar.scss`  | The `narrow-bar-button()` mixin, as [The Sass](#the-sass) describes.                                             |
| `@critsource/design-tokens/catalog`          | Every token with its custom property and values, as [The catalog](#the-catalog) describes.                       |

An Angular project loads both CSS files for the whole page through the `styles` option of each builder in `angular.json` that renders it, as [`apps/web/angular.json`](../../apps/web/angular.json) does for `build` and [`packages/ui/web/angular.json`](../ui/web/angular.json) for Storybook:

```json
"styles": [
    "@critsource/design-tokens/fonts.css",
    "@critsource/design-tokens/tokens.css",
    "src/styles.scss"
]
```

A component then reads a token through `var()`, such as `var(--color-background-page)`, and uses the semantic tokens only, as [Design tokens](../../docs/design.md#design-tokens) asks. No custom property can appear in a media query, so a component whose styles change at a breakpoint imports the Sass partial instead, as [`button.component.scss`](../ui/web/src/components/button/button.component.scss) does:

```scss
@use '@critsource/design-tokens/breakpoints.scss' as breakpoints;

@media (min-width: breakpoints.$breakpoint-desktop) {
    :host {
        display: inline-flex;
    }
}
```

A script that follows a breakpoint imports its constant instead, which Node.js and the Angular build read from the TypeScript source:

```ts
import { desktopBreakpoint } from '@critsource/design-tokens/breakpoints';

const desktop = matchMedia(`(min-width: ${desktopBreakpoint})`);
```

moon hashes the inputs of a project's own tasks only, so a change to the tokens would rerun none of the tasks that read them. The `css` file group of the `design-tokens` project holds the files that the package exports, and the modules and the export that the catalog reads. Add it to the inputs of each task that builds, serves, tests, or checks the styles or scripts that read them, as [`apps/web/moon.yml`](../../apps/web/moon.yml) and [`packages/ui/web/moon.yml`](../ui/web/moon.yml) do:

```yaml
inputs:
    - project: "design-tokens"
      group: "css"
```

## The CSS

Each token becomes a variable named after its path in kebab case, with no prefix and no set name: `color.accent.default` becomes `--color-accent-default`. A token that references another one keeps the reference as `var()`, so the CSS shows which primitive each semantic token takes its value from.

- **Sets.** `primitives` and `base` share one rule on `:root`, and `color/dark` and `viewport/mobile` each follow in a rule of their own on `:root`. `color/light` follows twice, once for a device that prefers light and once for `data-theme="light"`, then `viewport/tablet` inside the tablet media query, and `viewport/desktop` last, inside the desktop media query. [Themes](../../docs/design.md#themes) lists the selectors. Each rule resolves its references against the sets on `:root`, with the tokens of its own set over the ones they override. So `color/light` never overwrites a token of `color/dark` in the build, and `viewport/tablet`, which overrides only `space.page-inline`, resolves against the rest of `viewport/mobile`.
- **Color scheme.** The rules of `color/dark` and `color/light` each set `color-scheme` to their scheme.
- **Sizes** are in `rem` at 16 px to 1 rem, letter spacing included. Border widths stay in `px`.
- **Typography tokens** become one variable per property, such as `--typography-h1-font-size: var(--font-size-h1)`.
- **Shadows** become one `box-shadow` value each, such as `--shadow-raised`.
- **Font families** become the full stack of their family in the [font config](#the-fonts), such as `--font-family-body: 'Source Sans 3', 'Source Sans 3 Fallback', sans-serif`.
- **Descriptions** from Penpot become a comment above their variable.

## The Sass

`build` generates `scss/breakpoints.scss` from `src/breakpoints.ts`. Nobody generates the other two files of the `scss` folder. `scss/typography.scss` holds the `typography($name)` mixin, which sets `font-family`, `font-size`, `font-weight`, `letter-spacing`, `line-height`, `text-decoration`, and `text-transform` from the `--typography-<name>-*` variables of [The CSS](#the-css). It sits here because it reads only those variables, so any project that loads `tokens.css` can use it, and a change to how a typography token applies is one edit. A stylesheet imports it without a namespace:

```scss
@use '@critsource/design-tokens/typography.scss' as *;

h1 {
    @include typography(h1);
}
```

`scss/narrow-bar.scss` holds `$narrow-bar-width` and the `narrow-bar-button($container, $button)` mixin, so the bars of the UI library switch their buttons at one width. Where the size container named `$container` has less than `$narrow-bar-width` inside its padding, the mixin draws `$button` as a square around its icon, and keeps its `.label` in the page for assistive technology. Header and the bar of Mobile menu use it, as Mobile menu does here:

```scss
@use '@critsource/design-tokens/narrow-bar.scss' as *;

dialog[dma-mobile-menu] > .bar {
    container: dma-mobile-menu-bar / inline-size;
}

@include narrow-bar-button(dma-mobile-menu-bar, 'dialog[dma-mobile-menu] > .bar > .close');
```

## The fonts

`css/fonts.css` loads the families of the `font.family` tokens from the [Fontsource](https://fontsource.org) packages that the package lists under `dependencies`. [`src/fonts.ts`](src/fonts.ts) names each family's package, styles, fallback font, and generic family, and [Fonts](../../docs/design.md#fonts) describes how to add a family or a weight.

- **Faces.** Each subset and style of a family gets an `@font-face` rule, with the subsets, weight ranges, and `unicode-range` values that the `wght.css` and `wght-italic.css` of its package declare. Each rule names the family as its token does, such as `Source Sans 3`, uses `font-display: swap`, and points at the variable WOFF2 file through a relative path into `node_modules`. The Angular build and Storybook emit each file with a hashed name.
- **Fallbacks.** Each family gets a fallback face on `local('Arial')` or `local('Courier New')`, such as `Source Sans 3 Fallback`, whose `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` the build computes from the font files with [Capsize](https://github.com/seek-oss/capsize).
- **Format.** Prettier formats the file with the config of the repository, so `format-check` passes on what the build writes.

## The catalog

`@critsource/design-tokens/catalog` exports `catalog`, which lists each custom property of `tokens.css` with the token it comes from, so a page that documents the tokens can read them in the browser. Style Dictionary runs in Node.js only, so [`src/catalog.ts`](src/catalog.ts) reads `tokens.json` itself and repeats the rules of [The CSS](#the-css) in plain TypeScript. Each entry holds:

- **`name` and `property`**, such as `color.accent.default` and `--color-accent-default`. A typography token gives one entry per property, such as `typography.h1.font-size`, each with the description of the typography token.
- **`description`**, from Penpot, or an empty string when Penpot has none.
- **`page`**, the page of the token docs that the token belongs on: `Palette` for the tokens of `primitives`, and for the other sets the page of the first segment of the path, such as `Spacing` for `space`. A token of a group that `pageOfGroup` in `src/catalog.ts` lacks gets `undefined`.
- **`values`**, one for each set of themes and viewports where the value differs, resolved as the rules of `tokens.css` cascade: Light over Dark, and Tablet, then Desktop, over Mobile. A value applies in each pair of a theme and a viewport that its `contexts` list. It lists no theme when only the viewport changes the value, no viewport when only the theme does, and neither when nothing does. It holds the `value` as Penpot holds it, with its aliases resolved, such as `#BE222A`, the `alias` it references, such as `color.red.52`, its size in `rem` when `tokens.css` writes it in rem, and the `css` value that `tokens.css` declares.

A token added in Penpot reaches the catalog with the next export, without a change to the module, as long as its group has a page. The spec of the catalog fails when the catalog and the committed `tokens.css` disagree on a property or a value in any theme and viewport, and when a token has no page. Add a new group to `pageOfGroup` then.

The pages of `Foundations` in Storybook read the catalog, as [Storybook](../ui/web/README.md#storybook) in the `ui-web` README describes.

## Tasks

[`moon.yml`](moon.yml) defines the tasks below, and the project inherits `lint` from [`.moon/tasks/eslint.yml`](../../.moon/tasks/eslint.yml). Run each task from the repository root.

| Task        | Command                                                                                                   | Runs in CI | Cached |
|:------------|:----------------------------------------------------------------------------------------------------------|:----------:|:------:|
| `build`     | `node src/main.ts`                                                                                        |     no     |  yes   |
| `check`     | `node src/main.ts --check`                                                                                |    yes     |  yes   |
| `test`      | `vitest`                                                                                                  |     no     |   no   |
| `test-ci`   | `vitest run --reporter dot --reporter github-actions`                                                     |    yes     |  yes   |
| `typecheck` | `tsc --project tsconfig.lib.json && tsc --project tsconfig.spec.json && tsc --project tsconfig.node.json` |    yes     |  yes   |
| `lint`      | `eslint . --max-warnings 0`                                                                               |    yes     |  yes   |

Generate the files that the package exports. Run it after each export, each change to the fonts or the breakpoints, and each update of a Fontsource package, and commit the files it writes:

- `css/tokens.css`, from `tokens.json` and `src/breakpoints.ts`, with [Style Dictionary](https://styledictionary.com) and [`@tokens-studio/sd-transforms`](https://github.com/tokens-studio/sd-transforms), which read the export of Penpot.
- `css/fonts.css`, from `src/fonts.ts` and the CSS and font files of the Fontsource packages, with Capsize for the metrics of the fallbacks and Prettier for the format.
- `scss/breakpoints.scss`, from `src/breakpoints.ts`, which the build script writes without a tool.

```bash
pnpm moon run design-tokens:build
```

Check that the committed `css/tokens.css`, `css/fonts.css`, and `scss/breakpoints.scss` match what `build` generates, as CI does. The task writes nothing, and names the first line that differs:

```bash
pnpm moon run design-tokens:check
```

Run the unit tests with [Vitest](https://vitest.dev), and rerun them when a file changes:

```bash
pnpm moon run design-tokens:test
```

Run the unit tests once, as CI does. Both test tasks collect coverage into `coverage/` and fail when statements, branches, functions, or lines drop below 80%:

```bash
pnpm moon run design-tokens:test-ci
```

The `typecheck` task checks the sources, the tests, and the config files each with its own tsconfig, as [Architecture](../../docs/architecture.md#typescript-configs) describes. The `lint` task lints them with the `typescript` preset and the `tsdoc` config of [`@critsource/config-eslint`](../config-eslint/README.md). `moon.yml` adds the `sources` group of `common` to the inputs of both, since the build script imports the helpers and the type-aware rules read their types:

```bash
pnpm moon run design-tokens:typecheck
```

```bash
pnpm moon run design-tokens:lint
```
