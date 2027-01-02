# Design

This guide says where the designs of Critsource live, who can open them, and how a design becomes code. [Architecture](architecture.md) covers where that code goes.

## Where the designs live

The designs live in [Penpot](https://penpot.app), in the Critsource project of the Critsource team. Each file has a view link that opens without a Penpot account:

| File                       | Pages                                           | Holds                                                                                                                            | View link             |
|:---------------------------|:------------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------------|:----------------------|
| Design system              | Foundations, Components, Brand                  | The design tokens, the components with the build status of each, and the logo with the favicons and Open Graph image of the app. | [Open][design-system] |
| Desktop                    | Landing page, Privacy, Accessibility, Not found | The wireframes of every page at desktop widths.                                                                                  | [Open][desktop]       |
| Tablet                     | Landing page, Privacy, Accessibility, Not found | The wireframes of every page at tablet widths.                                                                                   | [Open][tablet]        |
| Mobile                     | Landing page, Privacy, Accessibility, Not found | The wireframes of every page at mobile widths.                                                                                   | [Open][mobile]        |
| Landing page · exploration | Mood board, Wireframe                           | The mood board and the first wireframe of the landing page.                                                                      | [Open][exploration]   |
| Docs                       | Roadmap                                         | The roadmap timeline that `ROADMAP.md` shows, in both color schemes.                                                             | [Open][docs]          |

The design system is a shared library: Desktop, Tablet, and Mobile use its components, so a change to a component reaches every page that uses it.

## Who can open them

Anyone can open the view links and use their Inspect tab to read the sizes, colors, and CSS of each shape. Only members of the Critsource team can edit or comment on the files; ask a [maintainer](../GOVERNANCE.md#maintainers) when you need access.

## Source of truth

Penpot decides how the app looks: its tokens, its layouts, and the variants and states that the design system draws. The code decides what the designs leave out, such as behavior, accessibility, and states that no design shows yet. When the code needs to look different from its design, change the design first, so Penpot never falls behind the code.

### Forced colors

In forced colors mode, such as a Windows contrast theme, the browser swaps the colors of the app for a few system colors and draws every border, the transparent ones included. Penpot can't show that mode, so each component, or each variant of one, that looks different in it describes that look in its component annotation, starting with `Forced colors:`. The annotation shows on the main component and in the Inspect tab of each copy, so whoever changes the component sees it. Button, Theme picker, and Theme option follow this. Before a pull request changes the forced colors look of a component, update its annotation in Penpot.

## From design to code

The Component inventory board, on the Components page of the design system, lists each component in build order with its status:

| Status   | Means                               |
|:---------|:------------------------------------|
| Planned  | Listed, but not designed yet.       |
| Designed | Drawn in Penpot, but not built yet. |
| In code  | Built in the repository.            |

Build a component once it is Designed, and give it the name it has in Penpot, so either side finds the other: the Nav link component becomes `dma-nav-link`. After its pull request merges, a team member sets the component to In code.

## Design tokens

The Design system file holds the design tokens, and [`@critsource/design-tokens`](../packages/design-tokens/README.md) keeps them in `tokens.json`, the single-file export of that file, and in `tokens.css`, the CSS custom properties generated from it. [ADR 0006](adr/0006-design-token-pipeline.md) records how they reach the code. A token changes in Penpot first, as [Source of truth](#source-of-truth) asks, so never edit either file by hand. After you change a token, export the tokens again:

1. Open the Design system file, and switch the sidebar to the Tokens tab.
2. Choose **Tools** at the bottom of the tab, then **Export**, and pick **Single file**.
3. Save the export over `packages/design-tokens/tokens.json`, as it is.
4. Generate `tokens.css` from it with `pnpm moon run design-tokens:build`.
5. Commit both files in one pull request.

CI fails a pull request whose `tokens.css` doesn't match what the build generates from its `tokens.json`, so a skipped build, or an edit to the CSS by hand, can't reach `main`.

The package also exports a catalog of the tokens, with the custom property, the description, and the value of each in every theme and viewport, for pages that document them. Its spec fails when it disagrees with `tokens.css`, as [The catalog](../packages/design-tokens/README.md#the-catalog) describes. The pages of `Foundations` in [Storybook](../packages/ui/web/README.md#storybook) read it: Colors shows the semantic colors and Palette the primitives, each with a swatch in the theme of the toolbar and its value in each theme where it differs. Typography shows a sample line of each text style, set in the theme of the toolbar and at the width of the preview, with the value of each property in each viewport where it differs, and the full font stack of each family. Spacing, Radius, Sizes, and Borders and effects list their tokens, with the value of each in each theme and viewport where it differs.

Components use the semantic tokens only, such as `--color-background-page`, never a primitive, such as `--color-neutral-19`. A primitive names a value of the palette or a scale, while a semantic token names its use, so a theme can change the value without touching the component. When a component needs a value that no semantic token holds, add the token in Penpot first. Review enforces the rule.

## Themes

The Design system file groups its themes in two: Color scheme holds Dark and Light, and Viewport holds Mobile, Tablet, and Desktop. `tokens.css` switches both groups with selectors, so a component reads the same variables in every theme. [ADR 0008](adr/0008-theme-mapping.md) records why, and [ADR 0014](adr/0014-tablet-page-margin.md) why Tablet sets only the page margin.

| Theme   | Selector                                                                                                    | Sets `color-scheme` |
|:--------|:------------------------------------------------------------------------------------------------------------|:-------------------:|
| Dark    | `:root`                                                                                                     | `dark`              |
| Light   | `:root:not([data-theme='dark'])` in `@media (prefers-color-scheme: light)`, and `:root[data-theme='light']` | `light`             |
| Mobile  | `:root`                                                                                                     | no                  |
| Tablet  | `:root` in `@media (min-width: 37.5em)`                                                                     | no                  |
| Desktop | `:root` in `@media (min-width: 64em)`                                                                       | no                  |

The color scheme follows the device until the reader picks one. The `data-theme` attribute on `<html>` overrides it: `dark` picks Dark, `light` picks Light, and no attribute, or any other value, follows the device. Each color block sets `color-scheme`, so the scrollbars and form controls that the browser draws match the theme. In [Storybook](../packages/ui/web/README.md#storybook), the theme toolbar sets `data-theme`, and the viewport control switches Mobile, Tablet, and Desktop.

The Tablet theme enables `viewport/mobile` and `viewport/tablet` together, and Tablet overrides only `space.page-inline`. The header, every Section, and the footer so get the wider margin, and keep the rest of the Mobile layout.

The header, every Section, and the footer put their content in one page column, at most `--size-content-max` (1200 px) wide and centered, with the `page-column` mixin of [`page-column.scss`](../packages/ui/web/src/components/page-column.scss) in `ui-web`. Each keeps `space.page-inline` as its inline padding, so up to 1440 px the column fills the space inside that padding, and the Viewport themes alone set the layout. Above 1440 px, the backgrounds and the header's bottom border still fill the page, while the content of every band lines up in the column. No Viewport theme is specific to those widths: Desktop still applies, and the column follows from `--size-content-max`.

No custom property can appear in a media query, so a component style that needs a breakpoint imports it from the Sass partial, which holds `$breakpoint-narrow`, `$breakpoint-tablet`, and `$breakpoint-desktop`:

```scss
@use '@critsource/design-tokens/breakpoints.scss' as breakpoints;

@media (min-width: breakpoints.$breakpoint-desktop) {
    // The Desktop layout.
}
```

A script that follows a breakpoint, such as a `matchMedia()` query, imports `narrowBreakpoint`, `tabletBreakpoint`, or `desktopBreakpoint` from `@critsource/design-tokens/breakpoints` instead.

The tablet and desktop breakpoints are `37.5em` and `64em` rather than `600px` and `1024px`, since an `em` in a media query follows the reader's font size setting. A reader who enlarges the text keeps the Mobile layout up to a wider window, as the `rem` sizes grow with it. [`src/breakpoints.ts`](../packages/design-tokens/src/breakpoints.ts) holds the values, and the build writes them to the partial, and the tablet and desktop ones to the media queries of `tokens.css` too.

The narrow breakpoint, `20em`, belongs to no Viewport theme. Below it, a component gives up room to keep its text readable, such as by wrapping the tabs of a tab list. At the default font size, that is a window narrower than 320 px. With the font size at 200%, it is one narrower than 640 px, which includes every phone held upright. Penpot draws no design for it.

## Fonts

The app loads the three families of the `font.family` tokens: Manrope for headings, Source Sans 3 for body text, and JetBrains Mono for game notation. [ADR 0010](adr/0010-font-loading.md) records how and why.

### Why the fonts are self-hosted

The web image serves the font files itself, so no reader's browser contacts a third party for them. A CDN would send each reader's IP address elsewhere, and browsers no longer share its cache between sites, so it would load no faster. The files come from the [Fontsource](https://fontsource.org) packages that `@critsource/design-tokens` lists under `dependencies`, so dependency updates reach them. Each family loads one variable WOFF2 file per subset and style, which covers every weight, and a browser downloads a subset only for a page that uses its characters.

### The font config

[`src/fonts.ts`](../packages/design-tokens/src/fonts.ts) lists each family with its Fontsource package, its styles, the local font of its fallback, and its generic family. From it, `design-tokens:build` writes:

- `css/fonts.css`, with an `@font-face` rule for each subset and style, and a fallback face for each family. The package exports it as `@critsource/design-tokens/fonts.css`, and the web app and Storybook load it next to `tokens.css`.
- A full stack for each `fontFamilies` token in `tokens.css`, such as `--font-family-body: 'Source Sans 3', 'Source Sans 3 Fallback', sans-serif`. Penpot renders only the first family of a token, so the stack comes from the config rather than from Penpot.

### Adding a family or a weight

A variable file covers every weight of its family, so a new weight needs only its `font.weight` token in Penpot, as long as the family offers it. The page of each family on [Fontsource](https://fontsource.org) lists its weight range. To add a family:

1. Add its `font.family` token in Penpot, and export the tokens, as [Design tokens](#design-tokens) describes.
2. Add the `@fontsource-variable` package of the family to the `fontsource` catalog and to the `dependencies` of `@critsource/design-tokens`, as [Adding a dependency](dependency-updates.md#adding-a-dependency) describes.
3. Add the family to `src/fonts.ts`, named as its token names it.
4. Run `pnpm moon run design-tokens:build`, and commit `fonts.css` and `tokens.css` with the export.

The build fails on a `fontFamilies` token whose family the config lacks. An update of a Fontsource package can change `fonts.css` too, so its pull request needs the build as well; `design-tokens:check` fails CI until it has it.

### How the fallbacks work

Every face uses `font-display: swap`, so text shows at once in a fallback and switches to the family once its file loads. So that the switch moves little text, each family gets a fallback face on a local font, such as `Source Sans 3 Fallback` on Arial. The build reads the metrics of the family from its Latin WOFF2 file with [`@capsizecss/unpack`](https://github.com/seek-oss/capsize/tree/master/packages/unpack), and those of Arial and Courier New from `@capsizecss/metrics`. It sets `size-adjust` so the average character widths match, and `ascent-override`, `descent-override`, and `line-gap-override` so each line keeps the height of the family. The metrics come from the default instance of each variable file, so the fallback matches some weights more closely than others.

A device without the local font, such as most Linux and Android devices, skips the fallback face and shows the generic family until the family loads.

## Roadmap timeline

The Roadmap page of the Docs file draws the epics of [`ROADMAP.md`](../ROADMAP.md) as a timeline, with an arrow from each epic to the epics it unblocks. The board uses the semantic tokens of the design system through the shared library, so it serves both color schemes, and a token change reaches it. Update it in the pull request that changes the roadmap, then export it again:

1. Move, add, or remove the cards on the Roadmap board, and redraw the arrows of each card that moved, since an arrow doesn't follow its cards.
2. Activate the Dark theme of the Color scheme group, and export the board as a PNG at 2x over `docs/images/roadmap-dark.png`.
3. Activate the Light theme, export the board the same way over `docs/images/roadmap-light.png`, and switch back to Dark.

The images are PNG rather than SVG: GitHub shows an SVG as an image, which can't load the fonts that Penpot's export names, so its text would fall back to another font.

## With an agent

The Penpot MCP server lets an agent read and export the shapes of a file, but only of the file that a team member has open with the Penpot MCP plugin. Without that, give the agent the view links above.

[design-system]: https://design.penpot.app/?screen=viewer&file-id=17092c62-56e2-8122-8008-ed1d7fea5bf0&page-id=17092c62-56e2-8122-8008-ed1d7fea5bf1&section=interactions&index=0&share-id=a49bec04-2314-4983-ac4d-2f483f4d8e58
[desktop]: https://design.penpot.app/?screen=viewer&file-id=51f2d744-23b9-8138-8008-edd7e2c6e857&page-id=51f2d744-23b9-8138-8008-edd7e2c6e858&section=interactions&index=0&share-id=d2842485-5e56-40a8-9efe-df5a63d91d3c
[tablet]: https://design.penpot.app/?screen=viewer&file-id=e7ca6b81-c0d3-8029-8008-fdd9ebc3e35a&page-id=30236a8e-51bf-80ba-8008-fdda9ba4ceea&section=interactions&index=0&share-id=dd7e7b56-b6cb-4652-9ee0-1f8095c3b4b0
[mobile]: https://design.penpot.app/?screen=viewer&file-id=110d30a4-9d92-80de-8008-edd7f79f65a1&page-id=110d30a4-9d92-80de-8008-edd7f79f65a2&section=interactions&index=0&share-id=ecd810d5-8de8-4fc6-9285-31c76e35bf13
[exploration]: https://design.penpot.app/?screen=viewer&file-id=275e4692-9a43-8087-8008-ecfce5bd5ca1&page-id=275e4692-9a43-8087-8008-ecfce5bd5ca2&section=interactions&index=0&share-id=3564107c-c9f0-42b8-be20-a6ac3fae426f
[docs]: https://design.penpot.app/?screen=viewer&file-id=3db45ae8-1dfd-81ce-8009-03dff6bb3ee8&page-id=3db45ae8-1dfd-81ce-8009-03dff6bb3ee9&section=interactions&index=0&share-id=71c6fb27-bb29-4385-8fec-a664c039083d
