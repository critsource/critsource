# Changelog

All notable changes to the web app are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- On the Privacy and Accessibility pages, Back after following a link in On this page now returns to where you were, such as the top of the page, instead of staying at the section the link led to.
- After you follow a link in On this page of the Privacy or Accessibility page to a short section or to one at the end of the page, or go Back to one from another page, the link you followed is marked as the current section, instead of the one before or after it. Screen readers now announce the right section as your current location, and the Accessibility page no longer lists this barrier under Known issues.
- On screens narrower than 640 px with your browser's font size at 200%, the tabs of the preview on the landing page wrap onto rows, and a long label, such as the one that says there is nothing to try yet, wraps onto more lines.
- With your browser's font size at 200%, the content of the landing page between the header and the footer now fits screens from 320 px wide, instead of running past the edge below 640 px. Long words break, with a hyphen where your browser can add one, and the boxes have narrower margins inside. The header and the footer still run past the edge on narrow screens.
- The Known issues of the Accessibility page no longer say that the header makes every page scroll sideways with your browser's font size at 200%. They now list the header and the footer, which run past a narrow screen, and the Privacy and Accessibility pages, which scroll sideways on screens narrower than 480 px.
- The arrow before the result of a roll or spell, on the landing page and the Not found page, now shows in the site's own font instead of a fallback font of your device.

## [0.6.0] - 2026-12-06

### Added

- A Privacy page at `/privacy` says which personal data the site processes, why, and for how long, who else sees it, and how to use your rights. The footer links to it.
- An Accessibility page at `/accessibility` says which standard the site aims for and how far it meets it, what it does to meet it, the barriers it knows of with a link to the issue of each, and how to report one, by email or on GitHub. The footer links to it.
- A path that no page answers, such as a broken link, now shows a Not found page titled "Page not found - Critsource" and returns status 404 instead of 200, so search engines no longer index broken links as pages. The page offers a link to the home page, a link that opens a bug report on GitHub, with the address of the broken link filled in once the page has loaded, and links to Features, the roadmap, and the FAQ. The image answers a missing file, such as a bundle of an older build, with a plain 404, as before.
- The landing page at `/` now says what Critsource is and that there is nothing to try yet, and links to the repository on GitHub to star it and to Discussions to share an idea. It explains how to watch the repository for releases.
- The hero of the landing page previews the app in three tabs, Prepare, Play, and Remember: an encounter, the initiative order with a dice roll, and the notes of a session. Each preview is marked Concept, since none of it is built yet, and Play shows first.
- The landing page says why one app beats the four a table uses to run a game: a "Why Critsource" section names the rules compendium, character sheets, world notes, and virtual tabletop, and points to Critsource holding all four in one place.
- The landing page lists the features the app will offer, grouped by when you use them in a game: before the session, at the table, and after it. A DM tag marks the tools for dungeon masters, and a link leads to every planned feature in the README. Each group previews what the app will show for it, marked Concept: the stats of Fireball, a roll of its damage, and a note of a session shared with the party.
- The landing page says what Critsource promises: its code is MIT-licensed on GitHub, its rules come from the SRD 5.1, and, once built, you can add your homebrew on top, export everything you make, and host your own copy. A Planned tag marks export and self-hosting, and a link leads to the roadmap.
- The landing page offers three ways to get involved before launch: star the repository on GitHub and watch its releases, share an idea in Discussions, or read the contributing guide and the code of conduct.
- The landing page answers the questions visitors ask most: whether Critsource is free, when you can use it, which rules it covers, whether it is official, whether you can bring your homebrew or run it on your own server, and who builds it. Open a question to read its answer.
- The landing page closes with a call to follow along: star the repository on GitHub or share an idea in Discussions, with the same buttons as the top of the page.
- The header and the menu on narrow screens link to the Features and FAQ sections of the landing page from every page, and to the roadmap on GitHub.

### Changed

- The footer now lists the links of the project in three groups: Project, with the roadmap, the changelog, and the source on GitHub; Community, with Discussions, the contributing guide, the code of conduct, and the support address; and Legal, with the MIT license and the Privacy and Accessibility pages. Its GitHub link now reads Source on GitHub.
- On narrow screens, the columns of links in the footer sit side by side where they fit, instead of each on a row of its own.
- On screens wider than 1440 px, the header and the footer line up with the content of the page in its centered column, instead of running out toward the edges of the screen. Their backgrounds and the header's bottom line still fill the width, while the footer's divider line spans the column.
- From 600 px up to desktop widths, such as on a tablet, pages keep a 48 px margin at the sides instead of 20 px, so the header, the sections, and the footer no longer run along the edge of the screen.
- The image now enforces its Content Security Policy: it sends the policy as `Content-Security-Policy` instead of `Content-Security-Policy-Report-Only`, so browsers block each script or style that neither the app nor Cloudflare's bot check loads. If you mount your own copy of `/etc/nginx/csp.inc`, change its header name to match.
- The light theme is less bright: pages, sections, and the footer use softer off-whites, the panels inside the cards stand out more, and divider lines are a little darker. The red glow at the top of the landing page and behind its closing call to action shows more clearly.

### Fixed

- The theme picker in the footer and the menu on narrow screens now shows only its icons when its labels no longer fit, so its options no longer run past its border.
- The Close button of the menu on narrow screens no longer runs into the logo. Below 304 px it shows only its icon.
- The Menu button in the header no longer runs into the logo on narrow screens. Below 304 px it shows only its icon, as Close does.
- The skip link, and the On this page links of the Privacy and Accessibility pages, now lead to the main content or the section of the page you are on, instead of the landing page, when you follow them before the page has finished loading, open them in a new tab, or copy them.

## [0.5.0] - 2026-11-22

### Added

- Every page now has a header with a link home, a GitHub button, and a theme picker, a menu for narrow screens, a skip link to the main content, and a footer with the license and the SRD 5.1 attribution.
- The image sends a `Content-Security-Policy-Report-Only` header with the app's HTML, so browsers report in their console each script or style that neither the app nor Cloudflare's bot check loads, and block nothing. Mount your own copy of `/etc/nginx/csp.inc` to change the policy. A later release enforces it.
- The image sends `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options` with every response, so browsers don't guess the type of a file, send no referrer to other sites, offer no device features such as the camera to scripts, and let no other site frame the app. An app that you embed in a frame on another site no longer loads there. Mount your own copy of `/etc/nginx/security-headers.inc` to change the headers, and send `Strict-Transport-Security` from the proxy that terminates TLS, since the image serves plain HTTP.

### Changed

- The landing page at `/` now arrives with its content in the HTML, so it shows before the app loads, and search engines and link previews that run no JavaScript see it too.

## [0.4.0] - 2026-11-22

### Changed

- The app is now called Critsource instead of D&D Mapp, and a red d20 replaces the M as its logo, favicon, home screen icon, and link preview. The old addresses on `dndmapp.nl.eu.org` redirect to the same pages on `critsource.com` until February 22, 2027, so update your bookmarks and links before then.

## [0.3.0] - 2026-11-21

### Changed

- **Breaking:** The Docker image is published as `critsource/web` instead of `dndmapp/web`. Pull `critsource/web` in your deployment, since `dndmapp/web` gets no further releases and keeps the tags it has.
- The app now runs at `www.critsource.com`, and the page names that address as its canonical URL and in link previews, instead of `www.dndmapp.nl.eu.org`.

## [0.2.0] - 2026-11-15

### Added

- A description and a preview image for links to the app, and the D&D Mapp logo as its favicon and home screen icon.
- A light theme, which the page shows when the device prefers a light color scheme.
- Smaller headings and spacing on phones and other narrow windows.

### Changed

- The page uses the colors of the D&D Mapp design system: a dark blue-gray background instead of a neutral gray one, and a matching off-white text color.
- The page sets its text in Source Sans 3, the body font of the D&D Mapp design system, instead of the browser's default font. The app serves its fonts itself, so loading them contacts no third party.

## [0.1.0] - 2026-11-10

### Added

- A placeholder page titled D&D Mapp, in a dark theme.
- The `dndmapp/web` Docker image, which serves the app with nginx on port 4200.
- The `BASE_HREF` build argument of the image, which serves the app under a base path, such as `/pr-42/`.
- `build-info.json`, which reports the commit and version of the build that a deployment serves.
- A `/healthz` endpoint and a `HEALTHCHECK` in the image, which report whether the container is healthy.

[unreleased]: https://github.com/critsource/critsource/compare/web@v0.6.0...HEAD
[0.6.0]: https://github.com/critsource/critsource/compare/web@v0.5.0...web@v0.6.0
[0.5.0]: https://github.com/critsource/critsource/compare/web@v0.4.0...web@v0.5.0
[0.4.0]: https://github.com/critsource/critsource/compare/web@v0.3.0...web@v0.4.0
[0.3.0]: https://github.com/critsource/critsource/compare/web@v0.2.0...web@v0.3.0
[0.2.0]: https://github.com/critsource/critsource/compare/web@v0.1.0...web@v0.2.0
[0.1.0]: https://github.com/critsource/critsource/releases/tag/web@v0.1.0
