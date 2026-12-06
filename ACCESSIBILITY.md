# Accessibility

This file covers how to report an accessibility barrier in Critsource, where the known barriers are listed, and what a change to the UI needs. The [Accessibility page](https://www.critsource.com/accessibility) of the site holds the accessibility statement.

## Our target

Critsource targets [WCAG 2.2](https://www.w3.org/TR/WCAG22/) at level AA. The [Accessibility page](https://www.critsource.com/accessibility) says how far the site meets it, how the site is tested, and when to expect a reply to a report.

## Reporting a barrier

When something on the site doesn't work for you, report it through the [Accessibility barrier form](https://github.com/critsource/critsource/issues/new?template=6-accessibility.yml). The issue is public, so email [support@critsource.com](mailto:support@critsource.com) instead to keep the details private. Tell us what got in your way; you don't need to share a disability.

## Known barriers

Every known barrier is an [open issue with the `accessibility` label](https://github.com/critsource/critsource/issues?q=is%3Aissue%20is%3Aopen%20label%3Aaccessibility).

## Changing the UI

A pull request that changes the UI keeps the site at the target. [Source of truth](docs/design.md#source-of-truth) in the design guide says the code decides accessibility, which the designs leave out, and [Forced colors](docs/design.md#forced-colors) says how to record in Penpot how a component looks in forced colors mode, such as a Windows contrast theme.

## Keeping this file current

The [maintainers](GOVERNANCE.md#maintainers) keep this file current. A pull request that changes the target, the barrier form, or what a UI change needs updates this file too.
