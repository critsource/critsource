/** The GitHub repository of Critsource, which the links below build on. */
export const repositoryUrl = 'https://github.com/critsource/critsource';

/** The Features section of the README. */
export const featuresUrl = `${repositoryUrl}#features`;

/** The roadmap of the project. */
export const roadmapUrl = `${repositoryUrl}/blob/main/ROADMAP.md`;

/** The releases of the project, which list what each version changes. */
export const releasesUrl = `${repositoryUrl}/releases`;

/** The discussions of the repository, where readers ask questions and propose ideas. */
export const discussionsUrl = `${repositoryUrl}/discussions`;

/** The Ideas category of the discussions, where readers propose ideas. */
export const ideasUrl = `${discussionsUrl}/categories/ideas`;

/** The guide for contributors. */
export const contributingUrl = `${repositoryUrl}/blob/main/CONTRIBUTING.md`;

/** The code of conduct of the community. */
export const codeOfConductUrl = `${repositoryUrl}/blob/main/CODE_OF_CONDUCT.md`;

/** The license of the project. */
export const licenseUrl = `${repositoryUrl}/blob/main/LICENSE`;

/**
 * The commits on `main`. A page adds the path of a file from the root of the repository to link to the history of
 * that file.
 */
export const commitsUrl = `${repositoryUrl}/commits/main`;

/** The issues of the repository. A page adds the number of an issue to link to it. */
export const issuesUrl = `${repositoryUrl}/issues`;

/**
 * The Bug form of the repository, empty. A page that knows what broke can add `title` and `description` to its query.
 */
export const newBugUrl = `${repositoryUrl}/issues/new?template=1-bug.yml`;

/** The Accessibility form of the repository, empty. */
export const newAccessibilityIssueUrl = `${repositoryUrl}/issues/new?template=6-accessibility.yml`;

/** The issues with the `accessibility` label, which list the known barriers. */
export const accessibilityLabelUrl = `${repositoryUrl}/labels/accessibility`;

/** The address that readers write to for support, and that the pages name as the contact. */
export const supportEmail = 'support@critsource.com';

/** The `mailto:` link to the support address. */
export const supportMailto = `mailto:${supportEmail}`;
