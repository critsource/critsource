# Web core

The core of the [web client](../../../apps/web/README.md): the root component, the app and server configs, and the routes, which lazy-load the domain modules of the web client. [`angular.json`](angular.json) configures the Angular CLI, and [`eslint.config.ts`](eslint.config.ts) applies the `angular` preset of [`@critsource/config-eslint`](../../config-eslint/README.md), which holds the rules.

## What belongs here

The shell of the web client that its domain modules build on, as [Architecture](../../../docs/architecture.md#projects) describes. A feature goes in the domain module it belongs to, at `packages/<domain>/web`, and a presentational component goes in [`ui-web`](../../ui/web/README.md).

- [`src/config/app.config.ts`](src/config/app.config.ts) holds `appConfig`, which provides the router with the routes and the scrolling to sections, and hydration with event replay.
- [`src/config/section-scrolling.ts`](src/config/section-scrolling.ts) holds `provideSectionScrolling`, which handles the `Scroll` events of the router: it scrolls to the element of a fragment that a link or the code navigates to, with its `scroll-margin`, and moves focus to it, scrolls to the top of it again on Back and Forward from another page, rather than to where the reader was in it, and leaves Back and Forward within a page to the browser.
- [`server/server.config.ts`](server/server.config.ts) holds `serverConfig`, which adds server rendering to `appConfig`, as [Prerendering](#prerendering) describes.
- [`src/config/app.routes.ts`](src/config/app.routes.ts) holds the routes. `''` loads `landingRoutes` of [`landing-web`](../../landing/web/README.md), the landing page, and then `legalRoutes` of [`legal-web`](../../legal/web/README.md), the Privacy and Accessibility pages. The router matches the routes of each module in turn, so a path that the landing page lacks falls through to the next. `**` and the fixed `not-found` route both show `NotFoundPage`, titled "Page not found - Critsource". It draws the Message page layout of the design: a decorative roll, the title, the actions that lead home and report the broken link, and the suggestions, which link to Features, the roadmap, and the FAQ. Once the app boots, the report link opens the Bug form with the missing URL, without its query and fragment, filled in; the prerendered page links the empty form, since it knows no path.
- `RootComponent`, in [`src/root/`](src/root), is the app shell: the Skip link, the Header with its Mobile menu, a `<main id="main">` around the router outlet, and the Footer, all from [`ui-web`](../../ui/web/README.md). The nav of the header, in the header and in the Mobile menu, links to the Features and FAQ sections of the landing page, which `provideSectionScrolling` scrolls to, and to the roadmap on GitHub. The footer holds three link groups: Project, with the roadmap, the changelog, and the source on GitHub; Community, with Discussions, the contributing guide, the code of conduct, and the support address; and Legal, with the MIT license and the Privacy and Accessibility pages. The links to the repository and the support address come from [`core-domain`](../domain/README.md). A page adds its link to that nav and to a link group of the footer once its page exists.

A domain module adds a route to `app.routes.ts` that loads it with `import()`, such as through `loadChildren`, so the app downloads the module only when a reader opens the route. The domain modules meet only through this router, as the [dependency rules](../../../docs/architecture.md#dependency-rules) require. ESLint lets `core-web` import a domain module of the web platform through `import()` only, and fails on the import unless [`package.json`](package.json) declares the module in its `dependencies`. The `lint` task in [`moon.yml`](moon.yml) lists the sources of each such module as an input, since the type-aware rules read their types, and the `domains` file group of [`web`](../../../apps/web/moon.yml) lists them for its `build`, `start`, and `image` tasks, so moon reruns them when a module changes. Both also list the sources of `core-domain`, whose links `RootComponent` reads.

## Using the package

The [web app](../../../apps/web/README.md) adds the package to its `dependencies` and bootstraps `RootComponent` with `appConfig` in the browser, as [`apps/web/src/main.ts`](../../../apps/web/src/main.ts) does, and with `serverConfig` during the build, as [`apps/web/src/main.server.ts`](../../../apps/web/src/main.server.ts) does.

The `exports` of [`package.json`](package.json) point at the TypeScript sources, and the web client compiles them as part of its own build, as [Architecture](../../../docs/architecture.md#modules-compile-from-source) describes. Each entry point has an `ng-package.json`, which the unit-test builder reads and which an `ng build` with ng-packagr would package as is.

## Entry points

| Import                         | Source                                 | Exports                                      |
|:-------------------------------|:---------------------------------------|:---------------------------------------------|
| `@critsource/core-web`         | [`src/index.ts`](src/index.ts)         | `RootComponent`, `NotFoundPage`, `appConfig` |
| `@critsource/core-web/server`  | [`server/index.ts`](server/index.ts)   | `serverConfig`                               |
| `@critsource/core-web/testing` | [`testing/index.ts`](testing/index.ts) | `RootHarness`, `NotFoundPageHarness`         |

The `testing` entry point holds the [component harnesses](https://angular.dev/guide/testing/component-harnesses-overview) for the tests of this package and the packages that build on it, and stays out of the production sources.

## Prerendering

`serverConfig` merges `appConfig` with `provideServerRendering` of [`@angular/ssr`](https://angular.dev/guide/ssr) and the server routes in [`server/server.routes.ts`](server/server.routes.ts), which pick how each route renders:

| Path              | Render mode | Output                                                                                                                      |
|:------------------|:------------|:----------------------------------------------------------------------------------------------------------------------------|
| `''`              | `Prerender` | `web:build` renders the landing page into `index.html`, which the app hydrates.                                             |
| `'privacy'`       | `Prerender` | `web:build` renders the Privacy page into `privacy/index.html`, which the app hydrates.                                     |
| `'accessibility'` | `Prerender` | `web:build` renders the Accessibility page into `accessibility/index.html`, which the app hydrates.                         |
| `not-found`       | `Prerender` | `web:build` renders the Not found page into `not-found/index.html`, which nginx serves with status 404 for an unknown path. |
| `**`              | `Client`    | The build writes the app shell to `index.csr.html`. It skips the catch-all route, so `not-found` writes the page of `**`.   |

`@angular/ssr` reaches the app through the `server` entry point only, so the bundle of the browser never imports it. A component on a prerendered route renders in Node during the build, so it follows the rules of [ADR 0013](../../../docs/adr/0013-prerendered-public-pages.md#decision).

## Testing

The tests load the [pointer setup file](../../../docs/testing.md#the-pointer-setup-file) of `ui-web` through the `setupFiles` of the `test` target in [`angular.json`](angular.json), which moves the pointer away before each test. They also load `tokens.css` through the `setupFiles` in [`vitest.config.ts`](vitest.config.ts), as [Design tokens](../../../docs/testing.md#design-tokens) describes. That is why both test tasks list the sources of `ui-web` and the `css` group of `design-tokens` as an input.

## Tasks

[`moon.yml`](moon.yml) defines the tasks below, and the project inherits `lint` from [`.moon/tasks/eslint.yml`](../../../.moon/tasks/eslint.yml). Run each task from the repository root.

| Task        | Command                            | Runs in CI | Cached |
|:------------|:-----------------------------------|:----------:|:------:|
| `test`      | `ng test`                          | no         | no     |
| `test-ci`   | `ng test -c ci`                    | yes        | yes    |
| `typecheck` | `tsc --project tsconfig.node.json` | yes        | yes    |
| `lint`      | `eslint . --max-warnings 0`        | yes        | yes    |

Run the unit tests with [Vitest](https://vitest.dev) in headless Chromium, rerun them when a file changes, and open the Vitest UI:

```bash
pnpm moon run core-web:test
```

Run the unit tests once, as CI does. On GitHub Actions, the `github-actions` reporter annotates the pull request with each failing test:

```bash
pnpm moon run core-web:test-ci
```

Both test tasks collect coverage into `coverage/core-web/` and fail when statements, branches, functions, or lines drop below 80%. The tests run in Chromium through [Playwright](https://playwright.dev), which [Development](../../../docs/development.md#browsers) installs.

Check the types of the config files, which `ng test` leaves out and ESLint and Vitest load without checking. [`tsconfig.node.json`](tsconfig.node.json) extends the `node.json` preset of [`@critsource/config-typescript`](../../config-typescript/README.md):

```bash
pnpm moon run core-web:typecheck
```

Lint the TypeScript and the templates with the rules of the `angular` preset. The task fails on any finding, warnings included:

```bash
pnpm moon run core-web:lint
```
