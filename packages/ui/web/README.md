# Web UI

The UI components of the [web client](../../../apps/web/README.md), which every app and module of the web platform may import. [ADR 0001](../../../docs/adr/0001-ui-and-token-packages.md) records why they live in a package of their own. [`angular.json`](angular.json) configures the Angular CLI and Storybook, and [`eslint.config.ts`](eslint.config.ts) applies the `angular` preset of [`@critsource/config-eslint`](../../config-eslint/README.md), which holds the rules.

## What belongs here

A component belongs here when it is presentational: it takes its content through content projection and its state through inputs, and uses no router or app state. The app or domain module that uses it does the wiring. Theme picker is the one exception: it reads and saves the choice through [`ThemeService`](#theme), as [ADR 0001](../../../docs/adr/0001-ui-and-token-packages.md) records. Footer holds a Theme picker, so it reaches the service through it. The package imports only packages for the whole workspace, as the [dependency rules](../../../docs/architecture.md#dependency-rules) require, so it stays below `core-web` and the domain modules.

Every component renders in Node when `web:build` prerenders a public route, so it follows the rules of [ADR 0013](../../../docs/adr/0013-prerendered-public-pages.md): it touches browser APIs only in event handlers or `afterNextRender`, injects `DOCUMENT` rather than read the global, and switches layout by viewport in CSS only.

[Build the design system in code](https://github.com/critsource/critsource/issues/199) adds the components, in the build order of the Component inventory in [Penpot](../../../docs/design.md#from-design-to-code). Each one takes its name from Penpot, and keeps its files in a folder of that name under [`src/components/`](src/components): the component, its template and styles, its spec, its stories, its docs page, and an `index.ts` that lists what the package exports of it. [`src/index.ts`](src/index.ts) takes one `export *` line per component. A few folders differ:

- A component with variant inputs, such as `kind`, also keeps their values in `<name>.types.ts`. Data table, Disclosure, Facts list, Footer, Header, Icon, Link group, Mobile menu, On this page, Skip link, Summary, Tabs, and Text page have none.
- Icon holds one component per glyph, which share a stylesheet, spec, stories, and docs page. Its `icons.ts` maps each glyph to its component for the spec and the stories, and stays out of `index.ts`.
- On this page also holds On this page link, the component of each link, which shares its spec, stories, and docs page.
- Tabs holds one component per part, Tab list, Tab, and Tab panel, which share a spec, stories, and docs page.
- Theme picker also holds the Theme option, the component of each choice, which the package doesn't export.

Code that several components share, and the package doesn't export, sits in `src/components` beside the folders. [`page-href.ts`](src/components/page-href.ts) renders the `href` of Skip link and On this page link, such as `#main`, as the path of the current page plus that hash, since the `<base href>` of the app would resolve the bare hash against the root page. [`plain-click.ts`](src/components/plain-click.ts) tells their click handlers whether a click is a plain click of the main button, so any other click, such as Ctrl+click (Cmd+click on macOS), stays with the browser.

## Using the package

Add the package to the `dependencies` of an app or module of the web platform, and import each component from `@critsource/ui-web`. The components read the [design tokens](../../design-tokens/README.md), so the app loads `fonts.css` and `tokens.css` through the `styles` of its `angular.json`, as [`apps/web/angular.json`](../../../apps/web/angular.json) does.

The `exports` of [`package.json`](package.json) point at the TypeScript sources, and each app compiles them as part of its own build, as [Architecture](../../../docs/architecture.md#modules-compile-from-source) describes. Each entry point has an `ng-package.json`, which the unit-test builder reads and which an `ng build` with ng-packagr would package as is.

## Components

| Component     | Selector                                    | Variants                                                                                                                                                                              |
|:--------------|:--------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Button        | [`button[dma-button]`, `a[dma-button]`][bu] | `kind`: `primary`, `secondary`, or `quiet`.                                                                                                                                           |
| Card          | [`dma-card`][ca]                            | `background`: `surface` or `raised`.                                                                                                                                                  |
| Chip          | [`dma-chip`][ch]                            | `kind`: `neutral`, `status`, or `dm`.                                                                                                                                                 |
| Data table    | [`table[dma-data-table]`][dt]               | None: Penpot draws one look, since a data table is not interactive.                                                                                                                   |
| Disclosure    | [`details[dma-disclosure]`][di]             | The `open` attribute of `<details>`: closed or open.                                                                                                                                  |
| Facts list    | [`dl[dma-facts-list]`][fl]                  | None: the layout follows the viewport, Desktop or Mobile.                                                                                                                             |
| Footer        | [`footer[dma-footer]`][fo]                  | None: the layout follows the viewport, Desktop or Mobile.                                                                                                                             |
| Header        | [`header[dma-header]`][he]                  | None: the layout follows the viewport, Desktop or Mobile.                                                                                                                             |
| Icon          | [`dma-icon-<glyph>`][ic]                    | One component per glyph: `menu`, `close`, `arrow-right`, `arrow-down`, `chevron-left`, `chevron-right`, `plus`, `minus`, `external`, `sun`, `moon`, `monitor`, `check`, and `github`. |
| Link          | [`a[dma-link]`][li]                         | `kind`: `inline`, `standalone`, or `quiet`.                                                                                                                                           |
| Link group    | [`dma-link-group`][lg]                      | None: Penpot draws one look, and its links draw their own states.                                                                                                                     |
| Logo          | [`dma-logo`][lo]                            | `kind`: `full` or `mark`. `size`: `large` or `small`.                                                                                                                                 |
| Mobile menu   | [`dialog[dma-mobile-menu]`][mm]             | None: Penpot draws the open menu only, which the browser opens and closes.                                                                                                            |
| Nav link      | [`a[dma-nav-link]`][nl]                     | `kind`: `bar` or `row`.                                                                                                                                                               |
| On this page  | [`nav[dma-on-this-page]` and its links][ot] | None: the layout follows the viewport, Desktop or Mobile, and Penpot draws the states of each link.                                                                                   |
| Section       | [`section[dma-section]`][se]                | `background`: `page` or `surface`.                                                                                                                                                    |
| Section intro | [`hgroup[dma-section-intro]`][si]           | `align`: `start` or `center`.                                                                                                                                                         |
| Skip link     | [`a[dma-skip-link]`][sl]                    | None: Penpot draws its focused look only.                                                                                                                                             |
| Summary       | [`section[dma-summary]` and its title][su]  | None: Penpot draws one look in both viewports, with points or a Facts list.                                                                                                           |
| Tabs          | [`dma-tab-list` and its parts][ta]          | None: Penpot draws the states of each tab.                                                                                                                                            |
| Text page     | [`article[dma-text-page]`][tx]              | None: the layout follows the viewport, Desktop or Mobile.                                                                                                                             |
| Theme picker  | [`fieldset[dma-theme-picker]`][tp]          | `display`: `labels` or `icons`.                                                                                                                                                       |

[bu]: src/components/button/button.component.ts
[ca]: src/components/card/card.component.ts
[ch]: src/components/chip/chip.component.ts
[dt]: src/components/data-table/data-table.component.ts
[di]: src/components/disclosure/disclosure.component.ts
[fl]: src/components/facts-list/facts-list.component.ts
[fo]: src/components/footer/footer.component.ts
[he]: src/components/header/header.component.ts
[ic]: src/components/icon/index.ts
[li]: src/components/link/link.component.ts
[lg]: src/components/link-group/link-group.component.ts
[lo]: src/components/logo/logo.component.ts
[mm]: src/components/mobile-menu/mobile-menu.component.ts
[nl]: src/components/nav-link/nav-link.component.ts
[ot]: src/components/on-this-page/index.ts
[se]: src/components/section/section.component.ts
[si]: src/components/section-intro/section-intro.component.ts
[sl]: src/components/skip-link/skip-link.component.ts
[su]: src/components/summary/index.ts
[ta]: src/components/tabs/index.ts
[tx]: src/components/text-page/text-page.component.ts
[tp]: src/components/theme-picker/theme-picker.component.ts

### Shared Sass

Sass that projects other than this one may need lives in [`@critsource/design-tokens`](../../design-tokens/README.md#the-sass), next to the tokens it reads, and a stylesheet imports it with `@use`. The package has three partials: `breakpoints.scss` for the desktop breakpoint, `typography.scss` for the `typography($name)` mixin, which sets the font properties of a `--typography-*` token, and `narrow-bar.scss` for the `narrow-bar-button($container, $button)` mixin, which shows the button of a narrow bar as its icon alone. A component stylesheet defines no copy of any of them:

```scss
@use '@critsource/design-tokens/typography.scss' as *;

:host {
    @include typography(body);
}
```

Sass that lays out the components of this package lives in `src/components`, and a stylesheet imports it by its relative path. [`page-column.scss`](src/components/page-column.scss) holds the `page-column` mixin, which caps the content of Header, Section, and Footer at `--size-content-max` and centers it, so the three line up above 1440 px:

```scss
@use '../page-column' as *;

section[dma-section] > .content {
    @include page-column;
}
```

### Encapsulation

A component keeps the emulated encapsulation of Angular, unless it styles elements that its own template does not create, such as projected content or the parts of a component it nests. Only then does it set `ViewEncapsulation.None`.

Its rules then reach the whole page, so the component scopes them itself. Every selector starts with the host selector, which the stylesheet keeps in `$host`, and prefers the child combinator, so a rule reaches no deeper than the element it styles:

```scss
$host: 'hgroup[dma-section-intro]';

#{$host} > p {
    margin: 0;
}
```

[`scoped-styles.spec.ts`](src/scoped-styles.spec.ts) reads the compiled styles of every component that turns encapsulation off, whether the package exports it or one of its templates uses it outside a `@defer` block. It fails on a selector that doesn't start with its host selector, or that reaches a sibling of the host with `+` or `~`. A rule that must leave its host, such as the scroll lock of Mobile menu on `:root`, goes on the list of exceptions in that spec, with the reason it must.

## Theme

`ThemeService` owns the color scheme that the reader picks, the one piece of state in this package that [ADR 0001](../../../docs/adr/0001-ui-and-token-packages.md) allows. [ADR 0008](../../../docs/adr/0008-theme-mapping.md) records how the choice maps to the themes of `tokens.css`. Inject the service where the reader picks a theme, such as the Theme picker:

- `theme` is a signal of the choice: `Theme.System`, `Theme.Dark`, or `Theme.Light`.
- `setTheme(theme)` applies a choice. Dark and Light save it under `dma-theme` through [`StorageService`](#storage) and set `data-theme` on `<html>`. System removes both, so the page follows `prefers-color-scheme` again.
- A missing or unknown saved value counts as System. When the choice can't be saved, it still applies until the page reloads.
- The service watches `dma-theme`, so a choice made in one tab applies in every open tab.
- During prerendering, it reports System and changes nothing.

The service reads the saved choice when it starts, but leaves `data-theme` alone until the reader picks a theme. An inline boot script in the `<head>` of [`apps/web/src/index.html`](../../../apps/web/src/index.html) sets it from `dma-theme` before the stylesheets load, so a reader who picked Light sees no flash of Dark while the app boots. The script can't import from this package, so it repeats the key, the values, and the default storage of `BROWSER_STORAGE`, and [`boot-script.spec.ts`](src/theme/boot-script.spec.ts) runs it against the service to keep the two in step. The test tasks list `index.html` as an input for that reason. Once the app gets a Content Security Policy, the script needs a hash in `script-src`.

## Storage

`StorageService` reads and writes the storage of the reader's browser for the settings that live there, such as the theme. It keeps no state of its own. The `BROWSER_STORAGE` token picks the storage: `localStorage` by default, and `null` during prerendering or when the browser blocks storage for the site.

Each method takes a key of `StorageKey`, so a misspelled key fails to compile and no two features share one. Add a key to [`storage.types.ts`](src/storage/storage.types.ts) before you save under it.

- `get(key)` returns the saved value, or `null` when there is none or the storage can't be read.
- `set(key, value)` and `remove(key)` return whether they worked, since the browser can block storage or run out of room. None of the methods throws.
- `watch(key, listener)` calls `listener` with the new value each time another tab changes `key`, and `null` when that tab removes it or clears the storage. It stops when the app is destroyed, or when you call the function it returns.

The methods use `tryCatchSync` from [`@critsource/common`](../../common/README.md), so the inputs of the tasks below list the sources of that package.

## Entry points

`@critsource/ui-web`, from [`src/index.ts`](src/index.ts), exports the components and services:

| Area          | Exports                                                                                                           |
|:--------------|:------------------------------------------------------------------------------------------------------------------|
| Button        | `ButtonComponent`, `ButtonKind`, `DEFAULT_BUTTON_KIND`, `buttonKindAttr`                                          |
| Card          | `CardComponent`, `CardBackground`, `DEFAULT_CARD_BACKGROUND`, `cardBackgroundAttr`                                |
| Chip          | `ChipComponent`, `ChipKind`, `DEFAULT_CHIP_KIND`, `chipKindAttr`                                                  |
| Data table    | `DataTableComponent`                                                                                              |
| Disclosure    | `DisclosureComponent`                                                                                             |
| Facts list    | `FactsListComponent`                                                                                              |
| Footer        | `FooterComponent`                                                                                                 |
| Header        | `HeaderComponent`                                                                                                 |
| Icon          | One `Icon<Glyph>Component` per glyph, such as `IconMenuComponent`                                                 |
| Link          | `LinkComponent`, `LinkKind`, `DEFAULT_LINK_KIND`, `linkKindAttr`                                                  |
| Link group    | `LinkGroupComponent`                                                                                              |
| Logo          | `LogoComponent`, `LogoKind`, `LogoSize`, `DEFAULT_LOGO_KIND`, `DEFAULT_LOGO_SIZE`, `logoKindAttr`, `logoSizeAttr` |
| Mobile menu   | `MobileMenuComponent`                                                                                             |
| Nav link      | `NavLinkComponent`, `NavLinkKind`, `DEFAULT_NAV_LINK_KIND`, `navLinkKindAttr`                                     |
| On this page  | `OnThisPageComponent`, `OnThisPageLinkComponent`                                                                  |
| Section       | `SectionComponent`, `SectionBackground`, `DEFAULT_SECTION_BACKGROUND`, `sectionBackgroundAttr`                    |
| Section intro | `SectionIntroComponent`, `SectionIntroAlign`, `DEFAULT_SECTION_INTRO_ALIGN`, `sectionIntroAlignAttr`              |
| Skip link     | `SkipLinkComponent`                                                                                               |
| Summary       | `SummaryComponent`, `SummaryTitleComponent`                                                                       |
| Tabs          | `TabListComponent`, `TabComponent`, `TabPanelComponent`                                                           |
| Text page     | `TextPageComponent`                                                                                               |
| Theme picker  | `ThemePickerComponent`, `ThemePickerDisplay`, `DEFAULT_THEME_PICKER_DISPLAY`, `themePickerDisplayAttr`            |
| Theme         | `ThemeService`, `Theme`, `DEFAULT_THEME`, `THEME_ATTRIBUTE`, `parseTheme`                                         |
| Storage       | `StorageService`, `StorageListener`, `StorageKey`, `BROWSER_STORAGE`                                              |

`@critsource/ui-web/testing`, from [`testing/index.ts`](testing/index.ts), exports the [component harnesses](https://angular.dev/guide/testing/component-harnesses-overview) and the [test helpers](#testing) for the tests of this package and the apps and modules that use it. It stays out of the production sources.

| Area              | Exports                                                                                                                                                                                                |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Button            | `ButtonHarness`, `ButtonLook`, `ButtonFocusRing`, `ButtonIconInsets`                                                                                                                                   |
| Card              | `CardHarness`, `CardLook`, `CardPart`, `CardPartLook`, `CardPartBox`, `CardSize`                                                                                                                       |
| Chip              | `ChipHarness`, `ChipLook`                                                                                                                                                                              |
| Data table        | `DataTableHarness`, `DataTableLook`, `DataTableInsets`, `DataTableLine`, `DataTableBox`                                                                                                                |
| Disclosure        | `DisclosureHarness`, `DisclosureIcon`, `DisclosureLook`, `DisclosureFocusRing`, `DisclosureSummaryBox`, `DisclosureDivider`                                                                            |
| Facts list        | `FactsListHarness`, `FactsListFact`, `FactsListPart`, `FactsListLook`, `FactsListPartBox`                                                                                                              |
| Footer            | `FooterHarness`, `FooterPart`, `FooterText`, `FooterLook`, `FooterTextLook`, `FooterAttributionLink`, `FooterBox`                                                                                      |
| Header            | `HeaderHarness`, `HeaderLook`, `HeaderPart`, `HeaderPartInsets`, `HeaderHomeFocusRing`                                                                                                                 |
| Icon              | `IconHarness`                                                                                                                                                                                          |
| Link              | `LinkHarness`, `LinkFocusRing`                                                                                                                                                                         |
| Link group        | `LinkGroupHarness`, `LinkGroupHeadingLook`, `LinkGroupBox`                                                                                                                                             |
| Logo              | `LogoHarness`                                                                                                                                                                                          |
| Mobile menu       | `MobileMenuHarness`, `MobileMenuLook`, `MobileMenuBox`, `MobileMenuBarLook`, `MobileMenuBarPart`, `MobileMenuBarPartInsets`, `MobileMenuBodyPart`, `MobileMenuDividerLook`, `MobileMenuThemeTitleLook` |
| Nav link          | `NavLinkHarness`, `NavLinkLook`, `NavLinkBox`, `NavLinkFocusRing`, `NavLinkIndicator`                                                                                                                  |
| On this page      | `OnThisPageHarness`, `OnThisPageTitleLook`, `OnThisPageBox`, `OnThisPageStickiness`                                                                                                                    |
| On this page link | `OnThisPageLinkHarness`, `OnThisPageLinkLook`, `OnThisPageLinkBox`, `OnThisPageLinkFocusRing`, `OnThisPageLinkIndicator`                                                                               |
| Section           | `SectionHarness`, `SectionLook`, `SectionBox`, `SectionSize`, `SectionFocusRing`                                                                                                                       |
| Section intro     | `SectionIntroHarness`, `SectionIntroPart`, `SectionIntroLook`, `SectionIntroPartBox`                                                                                                                   |
| Skip link         | `SkipLinkHarness`, `SkipLinkLook`, `SkipLinkBox`, `SkipLinkFocusRing`                                                                                                                                  |
| Summary           | `SummaryHarness`, `SummaryLook`, `SummaryTitleLook`, `SummaryPartBox`                                                                                                                                  |
| Tab list          | `TabListHarness`, `TabListDivider`, `TabListEdge`, `TabListFade`, `TabListScrollButtonHarness`, `TabListScrollButtonHarnessFilters`, `TabListScrollButtonLook`, `TabListScrollButtonBox`               |
| Tab               | `TabHarness`, `TabHarnessFilters`, `TabLook`, `TabBox`, `TabIndicator`, `TabFocusRing`                                                                                                                 |
| Tab panel         | `TabPanelHarness`, `TabPanelFocusRing`                                                                                                                                                                 |
| Theme option      | `ThemeOptionHarness`, `ThemeOptionHarnessFilters`, `ThemeOptionLook`, `ThemeOptionFocusRing`                                                                                                           |
| Theme picker      | `ThemePickerHarness`, `ThemePickerLook`                                                                                                                                                                |
| Storage           | `InMemoryStorage`                                                                                                                                                                                      |
| Providers         | `provideBrowserStorage`, `providePlatformId`                                                                                                                                                           |
| Test environment  | `setupTestEnvironment`, `TestEnvironment`, `TestEnvironmentOptions`, `ComponentTestEnvironmentOptions`                                                                                                 |
| Design tokens     | `readColorToken`                                                                                                                                                                                       |

## Testing

[Testing](../../../docs/testing.md) covers what the tests of every project share: testing a component through a host and its harness with `setupTestEnvironment`, running the tests against the design tokens in Dark with `readColorToken`, and the pointer setup file. This package holds those helpers, the harness of each of its components in [`testing/harnesses/`](testing/harnesses), and the setup file, [`testing/pointer.ts`](testing/pointer.ts). [`vitest.config.ts`](vitest.config.ts) loads `tokens.css` into its tests, and [`angular.json`](angular.json) loads the setup file.

Provide an `InMemoryStorage` through `provideBrowserStorage`, so a test leaves the storage of the browser and the other tests alone. Set its `blocked` to make it throw, as a browser does when it blocks storage for the site. `providePlatformId('server')` runs a test as prerendering does. A test of a change in another tab still needs `localStorage`, since the browser accepts only its own storage in a `StorageEvent`.

## Tasks

[`moon.yml`](moon.yml) defines the tasks below, and the project inherits `lint` from [`.moon/tasks/eslint.yml`](../../../.moon/tasks/eslint.yml). Run each task from the repository root.

| Task              | Command                                                                              | Runs in CI | Cached |
|:------------------|:-------------------------------------------------------------------------------------|:----------:|:------:|
| `test`            | `ng test`                                                                            | no         | no     |
| `test-ci`         | `ng test -c ci`                                                                      | yes        | yes    |
| `storybook`       | `ng run ui-web:storybook`                                                            | no         | no     |
| `build-storybook` | `ng run ui-web:build-storybook`                                                      | yes        | yes    |
| `typecheck`       | `tsc --project tsconfig.node.json && ngc --project tsconfig.storybook.json --noEmit` | yes        | yes    |
| `lint`            | `eslint . --max-warnings 0`                                                          | yes        | yes    |

Run the unit tests with [Vitest](https://vitest.dev) in headless Chromium, rerun them when a file changes, and open the Vitest UI:

```bash
pnpm moon run ui-web:test
```

Run the unit tests once, as CI does. On GitHub Actions, the `github-actions` reporter annotates the pull request with each failing test:

```bash
pnpm moon run ui-web:test-ci
```

Both test tasks collect coverage into `coverage/ui-web/` and fail when statements, branches, functions, or lines drop below 80%. The tests run in Chromium through [Playwright](https://playwright.dev), which [Development](../../../docs/development.md#browsers) installs.

Serve [Storybook](#storybook) at <http://localhost:6006>, which reloads on each change:

```bash
pnpm moon run ui-web:storybook
```

Build the static Storybook into `dist/storybook/`. The build fails on a story that does not compile, such as one with a broken import, so CI runs it:

```bash
pnpm moon run ui-web:build-storybook
```

Check the types of what no build checks: the config files, which `ng test` leaves out and ESLint, Vitest, and Storybook load without checking, and the components, stories, and their templates, which Storybook compiles without checking. [`tsconfig.node.json`](tsconfig.node.json) extends the `node.json` preset of [`@critsource/config-typescript`](../../config-typescript/README.md), and `ngc` checks the templates of [`tsconfig.storybook.json`](tsconfig.storybook.json) as the app build does:

```bash
pnpm moon run ui-web:typecheck
```

Lint the TypeScript and the templates with the rules of the `angular` preset. The task fails on any finding, warnings included:

```bash
pnpm moon run ui-web:lint
```

## Storybook

[Storybook](https://storybook.js.org) shows each component on its own, in the states its stories set up, so it can be checked against its [Penpot design](../../../docs/design.md). The stories and the docs pages document the components; the Vitest specs test them. [ADR 0007](../../../docs/adr/0007-storybook-on-vite.md) records why it runs on the Vite framework of Storybook, which is in preview, and [ADR 0009](../../../docs/adr/0009-storybook-through-angular-cli.md) why moon starts it through the Angular CLI.

The Storybook of `main` is online at <https://critsource.github.io/critsource/>. Each pull request that changes it publishes a preview under `pr/<number>/` and links it as a deployment, as [CI](../../../docs/ci.md#storybook) describes.

- Put each story next to its component, as `<name>.stories.ts`, so the glob in [`.storybook/main.ts`](.storybook/main.ts) picks it up.
- Import `Meta` and `StoryObj` from `@storybook/angular-vite`.
- Title the stories of each component with its category in the Penpot Component inventory and its name, such as `Elements/Button`, `Patterns/Card`, or `Regions/Header`. The `storySorts` of [`.storybook/main.ts`](.storybook/main.ts) sort the categories in the order of the inventory, after `Foundations`, which holds the pages of the design tokens.
- Write each page of the design tokens as an MDX file without stories in [`src/tokens/`](src/tokens), titled with `<Meta title="Foundations/<page>" />`. It filters the `catalog` of [`@critsource/design-tokens`](../../design-tokens/README.md#the-catalog) by its `page` and maps the tokens into tables with inline JSX, so a token added in Penpot shows up after the next export. Move logic beyond that mapping, such as the order of the text styles on Typography, into a module next to the page with a spec of its own, as [`typography.ts`](src/tokens/typography.ts) does, since CI loads no docs page. A swatch or sample drawn with `var(<property>)` follows the theme toolbar and the width of the preview. A docs page has no viewport control, so the table lists the value in each theme and viewport where it differs. Wrap each table in a `div` with `role="region"`, an `aria-label`, `tabIndex={0}`, and `overflowX: 'auto'`, so a wide table scrolls inside its column in a narrow preview rather than the whole page, and a keyboard can scroll it. `Foundations/Colors` shows the semantic colors, `Foundations/Typography` a sample line of each text style with the scales it references, and `Foundations/Palette` the primitives, which include the ones they reference. `Foundations/Spacing`, `Foundations/Radius`, `Foundations/Sizes`, and `Foundations/Borders and effects` list their tokens in tables, without a swatch or sample.
- Describe each input that takes one value of a constant object, such as `LogoKind`, with `radioArgType` from [`.storybook/arg-types.ts`](.storybook/arg-types.ts). It gives the input a radio control and a table row with its description, its values, and its default, which Storybook cannot read from the component without Compodoc.
- Draw a hover or focus state in a story of its own with the `pseudo` parameter of [`storybook-addon-pseudo-states`](https://github.com/chromaui/storybook-addon-pseudo-states), such as `parameters: { pseudo: { hover: true } }` or `{ focusVisible: true }`. The addon applies the styles of the state without a pointer or keyboard, so the story stays in that state for comparison with Penpot.
- Write the docs page of each component as `<name>.mdx` next to its stories, with `<Meta of={...} />` pointing at them, so Storybook shows it as the Docs entry of the component. Import the doc blocks, such as `Canvas` and `Controls`, from `@storybook/addon-docs/blocks`.
- Show the iframe Canvas of a story with `layout: 'fullscreen'` at the width of its viewport by wrapping it in a box as wide as the viewport plus 2 px for the border of the Canvas, such as `<div style={{ maxInlineSize: '392px' }}>` for the 390 px Mobile story of Footer. A story with the default padded layout, or a centered one, adds an 8 px border on each side of its iframe, so its box takes 16 px more. The viewport of a story sizes only its own view, not the iframes of the docs page.
- Set up the providers that every story needs in [`.storybook/preview.ts`](.storybook/preview.ts), with the `applicationConfig` decorator. Storybook runs the stories zoneless, as the app does.
- Check each story in both color schemes and all three viewports. The `styles` of the Storybook targets in [`angular.json`](angular.json) load [`fonts.css` and `tokens.css`](../../design-tokens/README.md) into the preview, and [`.storybook/preview.css`](.storybook/preview.css) paints the canvas in the page background of the theme and sets its text in the body typography, as the web app does. It also draws the iframes of a docs page as blocks, so the boxes of their stories show no scrollbar. The theme toolbar switches Dark and Light by setting `data-theme` on `<html>`, through the decorator of `@storybook/addon-themes` when a story renders, and through a listener on the theme global in [`.storybook/preview.ts`](.storybook/preview.ts), which also covers a docs page without stories. The viewport control switches Mobile, Tablet, and Desktop, as [Themes](../../../docs/design.md#themes) describes.
