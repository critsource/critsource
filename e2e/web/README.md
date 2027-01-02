# Web end-to-end tests

The end-to-end tests of the [web client](../../apps/web/README.md): [Playwright](https://playwright.dev) tests that run against the app in Chromium. [`playwright.config.ts`](playwright.config.ts) configures Playwright, and [`eslint.config.ts`](eslint.config.ts) applies the `playwright` preset of [`@critsource/config-eslint`](../../packages/config-eslint/README.md), which holds the rules.

## What belongs here

The project tests what only the running app shows: what nginx serves, that the app boots, and what happens before it does. Each spec in [`src/`](src) covers one area of the app:

| Spec                                                 | Covers                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|:-----------------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [`app.spec.ts`](src/app.spec.ts)                     | `/` shows the landing page in the app shell without JavaScript and once it hydrates.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [`not-found.spec.ts`](src/not-found.spec.ts)         | Unknown paths return 404 with the Not found page, with or without JavaScript, and its actions and suggestions link without it; once the app boots, the report link adds the missing URL. At 320 px nothing scrolls sideways. Missing files get a plain 404.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [`navigation.spec.ts`](src/navigation.spec.ts)       | The header links to the sections of the landing page, and the footer lists its project, community, and legal links, on every page; following a header link scrolls there, also on Back and Forward. The skip link points at the main content of each page.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [`legal.spec.ts`](src/legal.spec.ts)                 | `/privacy` and `/accessibility` serve their prerendered statements with no redirect, show them without JavaScript, and hydrate them without errors. The footer link to each is marked as the current page, and the way back home restores the title of the app. On this page jumps to a section with or without JavaScript and opens one in a new tab on Ctrl+click (Cmd+click on macOS). It marks each section it jumps to, short ones included, and marks it again on Back from another section or page. It keeps its section on Back and Forward and focus where it is on a Back that the router skips, and leaves the scroll within that section to the browser, which restores it on Forward. Back from a section returns to where the reader was before they followed its link: the top of the page, or the section they left. |
| [`layout.spec.ts`](src/layout.spec.ts)               | The header, the hero, and the footer line up on the page margin of each Viewport theme, and on the page column above 1440 px.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`theme.spec.ts`](src/theme.spec.ts)                 | The boot script in `index.html` applies a saved Light theme before the app boots, and the app follows the device under System.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| [`csp.spec.ts`](src/csp.spec.ts)                     | Every route loads with no violation of the enforced policy, with and without a saved theme, and each response has its own nonce.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| [`headers.spec.ts`](src/headers.spec.ts)             | Each HTML page, a bundle, `build-info.json`, and a missing file carry every security header of the image.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [`accessibility.spec.ts`](src/accessibility.spec.ts) | Axe finds no violation of WCAG 2.2 at level A or AA on the landing, Privacy, Accessibility, and Not found pages, in the dark and the light theme, at the desktop width and at 320 px, once the app hydrates.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [`text-size.spec.ts`](src/text-size.spec.ts)         | At 320 px with the default font size of the browser at 32 px, the main content of the landing page fits the viewport, with every FAQ answer open and on each tab of the preview: nothing in it runs past a side, scrolls, or clips, and every text is twice its default size.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

Add a test to the spec of its area, or a new `src/<area>.spec.ts` for a new area. Test the behavior of a component or service in the unit tests of the project that holds it instead.

## Tasks

[`moon.yml`](moon.yml) defines the tasks below, and the project inherits `lint` from [`.moon/tasks/eslint.yml`](../../.moon/tasks/eslint.yml). Run each task from the repository root.

| Task        | Command                     | Runs in CI | Cached |
|:------------|:----------------------------|:----------:|:------:|
| `e2e`       | `playwright test --ui`      |     no     |   no   |
| `e2e-ci`    | `playwright test`           |    yes     |   no   |
| `typecheck` | `tsc`                       |    yes     |  yes   |
| `lint`      | `eslint . --max-warnings 0` |    yes     |  yes   |

Open the Playwright UI to run and debug the tests. The tests reach the dev server at <https://localhost:4200> when it is already up, and start one otherwise, which needs the [one-time HTTPS setup](../../docs/development.md#https-for-the-dev-server). That is the same server as <https://localhost.www.critsource.com:4200>, under a host that the tests need no hosts file entry for:

```bash
pnpm moon run web-e2e:e2e
```

Run the tests once with the CI settings, against the [web image](../../apps/web/README.md#image) behind [Caddy](https://caddyserver.com), as CI does. Playwright retries each failing test twice and records a trace on the first retry. The HTML report lands in `playwright-report/`. The task needs Docker, and no mkcert certificate:

```bash
pnpm moon run web-e2e:e2e-ci
```

[`global-setup.ts`](global-setup.ts) starts the stack of [`compose.yaml`](compose.yaml) and stops it once the tests finish:

- `web` runs `critsource/web:edge`, the image of the latest commit of `main` that changed it, or the image that `WEB_IMAGE` names. The stack pulls it on every run, except an image with the `local` tag, which no registry holds.
- `caddy` serves the app at <https://localhost:4200>, on the port of the dev server, with a certificate of its internal CA. [`Caddyfile`](Caddyfile) configures it.

When a server already listens on port 4200, the tests run against that server instead, and the stack stays down. The dev server works, but a container of the web image serves plain HTTP on that port, so the tests fail against it. Stop such a container before you run the task.

To test your local changes to the web app, build `critsource/web:local` and point the stack at it:

```bash
pnpm moon run web:image
WEB_IMAGE=critsource/web:local pnpm moon run web-e2e:e2e-ci
```

CI sets `WEB_IMAGE` to the image that it pushed for the commit, and tests `critsource/web:edge` when it pushed none, as [CI](../../docs/ci.md#pull-requests-and-main) describes.

To test a deployed environment instead, set `BASE_URL` to its URL. The tests then start no stack and use no dev server, and the browser checks the certificate of the environment. A release runs them against staging this way before it reaches production, as [Releasing](../../docs/releasing.md#what-the-release-workflow-checks) describes:

```bash
BASE_URL=https://staging.critsource.com/ pnpm moon run web-e2e:e2e-ci
```

Check the types of the tests, `global-setup.ts`, and the config files, which Playwright and ESLint run without checking. [`tsconfig.json`](tsconfig.json) extends the `node.json` preset of [`@critsource/config-typescript`](../../packages/config-typescript/README.md):

```bash
pnpm moon run web-e2e:typecheck
```

Lint the tests and the config files with [ESLint](https://eslint.org) and the rules of the `playwright` preset, which include those of [`eslint-plugin-playwright`](https://github.com/mskelton/eslint-plugin-playwright). The task fails on any finding, warnings included:

```bash
pnpm moon run web-e2e:lint
```

The tests run in the full Chromium build of the Playwright version in the `playwright` catalog, in the new headless mode. Both test tasks use the build that [Development](../../docs/development.md#browsers) installs.
