# Core domain

The plain TypeScript that every platform of Critsource shares, such as the links of the project. [`eslint.config.ts`](eslint.config.ts) applies the `typescript` preset of [`@critsource/config-eslint`](../../config-eslint/README.md), which holds the rules.

## What belongs here

Code that knows Critsource but no platform: no Angular, DOM, or Node.js APIs, since the modules of every platform import it. Today that is the links of the project and its support address: `core-web`, `landing-web`, and `legal-web` read them from here. A helper that knows nothing about Critsource goes in [`common`](../../common/README.md), and code that belongs to one platform goes in the module of that platform, such as [`core-web`](../web/README.md).

## Using the package

Add `@critsource/core-domain` to the `dependencies` of the module, and add the `sources` group of the `core-domain` project to the inputs of each task that compiles it, as [Modules compile from source](../../../docs/architecture.md#modules-compile-from-source) describes. Add it to the inputs of `lint` too, since its type-aware rules read the types of the package, as [`core-web`](../web/moon.yml) does. A module may depend on the `domain` package of `core`, as the [dependency rules](../../../docs/architecture.md#dependency-rules) allow.

The `exports` of [`package.json`](package.json) point at the TypeScript sources, so each project compiles them in its own build. The sources import each other with the `.ts` extension, as the `node` preset of [`@critsource/config-typescript`](../../config-typescript/README.md) allows.

## Links

[`src/links.ts`](src/links.ts) exports each link as a `const`, and [`src/index.ts`](src/index.ts) re-exports them:

| Export                     | Value                                                                 |
|:---------------------------|:----------------------------------------------------------------------|
| `repositoryUrl`            | The GitHub repository of Critsource, which the other links build on.  |
| `featuresUrl`              | The Features section of the README.                                   |
| `roadmapUrl`               | `ROADMAP.md` on `main`.                                               |
| `releasesUrl`              | The releases of the repository, which list what each version changes. |
| `discussionsUrl`           | The discussions of the repository.                                    |
| `ideasUrl`                 | The Ideas category of the discussions.                                |
| `contributingUrl`          | `CONTRIBUTING.md` on `main`.                                          |
| `codeOfConductUrl`         | `CODE_OF_CONDUCT.md` on `main`.                                       |
| `licenseUrl`               | `LICENSE` on `main`.                                                  |
| `commitsUrl`               | The commits on `main`. Add the path of a file for its history.        |
| `issuesUrl`                | The issues of the repository. Add the number of an issue to link it.  |
| `newBugUrl`                | The Bug form of the repository, empty.                                |
| `newAccessibilityIssueUrl` | The Accessibility form of the repository, empty.                      |
| `accessibilityLabelUrl`    | The issues with the `accessibility` label.                            |
| `supportEmail`             | The support address.                                                  |
| `supportMailto`            | The `mailto:` link to the support address.                            |

## Testing

The package has no tests and no `test` or `test-ci` task yet, since it holds constants and no logic. Once it holds logic, add unit tests that run with Vitest in Node.js, as `common` does, and a row for a `domain` package to the table in [Testing](../../../docs/testing.md).

## Tasks

[`moon.yml`](moon.yml) defines the `typecheck` task, and the project inherits `lint` from [`.moon/tasks/eslint.yml`](../../../.moon/tasks/eslint.yml). Run each task from the repository root.

| Task        | Command                                                               | Runs in CI | Cached |
|:------------|:----------------------------------------------------------------------|:----------:|:------:|
| `typecheck` | `tsc --project tsconfig.lib.json && tsc --project tsconfig.node.json` |    yes     |  yes   |
| `lint`      | `eslint . --max-warnings 0`                                           |    yes     |  yes   |

Check the types of the sources and of the config file, each with its own tsconfig, as [TypeScript configs](../../../docs/architecture.md#typescript-configs) describes. [`tsconfig.lib.json`](tsconfig.lib.json) leaves out the Node.js types, so a Node.js API in the sources fails the check, as [What belongs here](#what-belongs-here) requires. [`tsconfig.node.json`](tsconfig.node.json) keeps them, since `eslint.config.ts` runs in Node.js and reads `import.meta.dirname`:

```bash
pnpm moon run core-domain:typecheck
```

Lint the sources with the `typescript` preset:

```bash
pnpm moon run core-domain:lint
```
