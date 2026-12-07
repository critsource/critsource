# Lessons

Rules learned from the reviews of past pull requests in this repository. A reviewer cites a lesson as a Suggestion. Personal lessons go in `lessons.local.md` next to this file, which git ignores.

## Docs

- Make every comment, JSDoc, README line, and changelog entry claim only what the code does, scoped to the case it holds for: reviewers read each claim against the code. Sources: `critsource/critsource#738`, `critsource/critsource#749`, `critsource/critsource#734`, `critsource/critsource#610`, `critsource/critsource#728`, `critsource/critsource#768`, `critsource/critsource#721`, `critsource/critsource#751`, `critsource/critsource#783`, `critsource/critsource#784`, `critsource/critsource#793`, `critsource/critsource#795`, `critsource/critsource#782`, `critsource/critsource#815`, `critsource/critsource#828`.
- Search for docs the change makes false, outside the diff too: README bullets, class comments, sibling docs, and the twin of a rewritten comment. A stale statement outside the diff is still Blocking. Sources: `critsource/critsource#610`, `critsource/critsource#751`, `critsource/critsource#748`, `critsource/critsource#738`, `critsource/critsource#721`, `critsource/critsource#793`, `critsource/critsource#818`.
- When a change edits the Privacy or Accessibility statement, set its Last updated date to the day it merges, and update the spec that pins it: each statement promises that the date at the top changes with it. Source: `critsource/critsource#818`.

## Pull requests

- Make the description cover every part of the change, keep its Testing claims to what the tests check and its other claims to what the files they name say, and update it after each push that changes what it describes: reviewers check the description against the diff. Sources: `critsource/critsource#738`, `critsource/critsource#748`, `critsource/critsource#610`, `critsource/critsource#749`, `critsource/critsource#751`, `critsource/critsource#783`, `critsource/critsource#784`, `critsource/critsource#825`.

## Issues

- Keep the linked issue in step: update a criterion the change reshapes, and record declared gaps before it closes, so the closed issue matches what shipped. Sources: `critsource/critsource#768`, `critsource/critsource#728`, `critsource/critsource#610`, `critsource/critsource#783`, `critsource/critsource#788`, `critsource/critsource#782`.

## Code

- Before writing new code, find and follow how the repository already does the same thing, such as test setup helpers, names, comment width, and issue title style: reviewers ask for the existing pattern. Sources: `critsource/critsource#738`, `critsource/critsource#751`, `critsource/critsource#728`, `critsource/critsource#783`, `critsource/critsource#805`, `critsource/critsource#810`, `critsource/critsource#818`.
- Name variables after what they hold, so a reader need not trace them. Sources: `critsource/critsource#738`, `critsource/critsource#751`, `critsource/critsource#768`.
- When a package imports another, add the imported package's sources to the `lint` inputs in its `moon.yml` too: the type-aware rules read the imported types, so a change to them reruns lint rather than hitting the cache. Source: `critsource/critsource#748`.
- When a module, or a package for the whole workspace in the `library` layer, gains a TypeScript export, add its `paths` entry to `tsconfig.base.json`, as step 4 of [Adding a project](../architecture.md#adding-a-project) says: the file maps every such export whether or not a project imports it yet. Source: `critsource/critsource#783`.
- Put what several files repeat, such as a click guard or the list of public pages that specs check, in one place they share, as `injectPageHref` does for their `href`: copies drift apart. Sources: `critsource/critsource#793`, `critsource/critsource#782`.

## Tests

- Check that each new test fails without the code it covers, by removing or mutating that code once: a test that passes either way guards nothing. Read a `computed` once before changing what it follows, so its test fails when it stops tracking that source. Sources: `critsource/critsource#738`, `critsource/critsource#751`, `critsource/critsource#749`, `critsource/critsource#610`, `critsource/critsource#728`, `critsource/critsource#768`, `critsource/critsource#783`, `critsource/critsource#793`.
- Give each branch and edge case of new logic a test, and run a claim about both themes or both viewports in both: a branch, theme, or viewport no test runs is where the next regression lands. Sources: `critsource/critsource#738`, `critsource/critsource#610`, `critsource/critsource#728`, `critsource/critsource#784`, `critsource/critsource#787`, `critsource/critsource#793`, `critsource/critsource#782`, `critsource/critsource#818`.
- Set up specs through `setupTestEnvironment`, as [Testing a component](../testing.md#testing-a-component) describes, and `providePlatformId` from `@critsource/ui-web/testing`. Capture the viewport size in the describe body before restoring it, so the restore returns to the size the file started with. Sources: `critsource/critsource#738`, `critsource/critsource#721`.
- Before you state what fails on `main`, read the `org.opencontainers.image.revision` label of the image the run used, or build one from the base: `critsource/web:edge` is the image of the latest commit that changed the web app, and can lag `main`. Source: `critsource/critsource#818`.
- When a test checks that the page returns to a scroll position, assert first that the page left it: when the content or the viewport keeps the page in place, the test passes without the code it covers. Source: `critsource/critsource#820`.

## Layout

- Measure layouts with a classic 15 px scrollbar and at a 200% root font size, and derive edges from `clientWidth`: an overlay scrollbar and the default font size hide overflow and off-center columns. Sources: `critsource/critsource#721`, `critsource/critsource#728`, `critsource/critsource#610`, `critsource/critsource#749`, `critsource/critsource#784`, `critsource/critsource#809`.
- Keep a band or section that centers with auto margins a block, never a flex container: a flex item with auto margins shrinks to its content, as [`page-column.scss`](../../packages/ui/web/src/components/page-column.scss) notes. Sources: `critsource/critsource#749`, `critsource/critsource#721`.

## Accessibility

- Give a list that drops its markers `role="list"`, and build a Card grid as a `ul` of `li`s: Safari drops the list role of an unmarked list, and the list tells assistive technology how many cards there are, as [`card.mdx`](../../packages/ui/web/src/components/card/card.mdx) describes. Sources: `critsource/critsource#749`, `critsource/critsource#728`.
- When moving focus to a target, add `tabindex` only until it blurs, draw the inset ring on `:focus-visible`, and name the target with `aria-labelledby`. A lasting `tabindex` lets a later click inside the target focus it, a full-width target clips a ring drawn outside its edge, and assistive technology announces the name when focus arrives. Source: `critsource/critsource#738`.
- Return from a link's click handler before `preventDefault()` on a button other than the main one or with Ctrl, Meta, Shift, or Alt held: those clicks open the link in a new tab or window, or download it. Source: `critsource/critsource#793`.
- Change the status of the Accessibility statement only after a check of the build that ships it, even when a fix removes the last known issue that fails: the status covers every page, and the changes since the last check are unchecked. Source: `critsource/critsource#818`.

## Stories

- Size an iframe docs Canvas to its story's viewport yourself, give full-width bands `layout: 'fullscreen'`, and give a focus or hover state its own story. The viewport of a story sizes only its own view, not the iframes of the docs page, as [Storybook](../../packages/ui/web/README.md#storybook) in the `ui-web` README describes, and a reviewer can check only the states a story shows. Sources: `critsource/critsource#734`, `critsource/critsource#721`, `critsource/critsource#738`.
- Share markup that several docs pages repeat from an `.mdx` file in `.storybook/`, rather than copying it into each page: the stories glob reads `src/` only, so the file compiles as an import without becoming a page. Source: `critsource/critsource#788`.

## Landing page

- A new landing section updates its bullet and the testing exports row in the [`landing-web` README](../../packages/landing/web/README.md), and is checked in both the no-JS and the hydrated tests of [`app.spec.ts`](../../e2e/web/src/app.spec.ts): the README lists every section and harness, and the page shows each section before and after it hydrates. Sources: `critsource/critsource#610`, `critsource/critsource#728`.
