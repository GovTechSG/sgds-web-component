# Contributing Guide

[![Commitizen friendly](https://img.shields.io/badge/commitizen-friendly-brightgreen.svg)](http://commitizen.github.io/cz-cli/)

Thank you so much for contributing to @govtechsg/sgds-web-component. Please read this guideline before starting your development works.

## Contributing workflow

To contribute, please start off at the Issue section of our github repository.

1. Checkout our Issue section to search for similar bugs/issues/feature request that you encounter. Someone else might have already raised a similar issue.
2. If your issue is not found, open an issue !
3. Follow the instructions of the issue request form and answer them
4. Describe your bug / new feature request as detailed as possible. For new feature request, let us know your motivation behind your proposal and how you intend to build the feature. For bug fixes, let us know how you intend to fix the bug.
5. An SGDS admin will pick up on the discussion and notify you if the proposal is accepted
6. Once accepted, you can fork the repository and start working away !
7. Raise a PR, tagging the issue number, and request a review from one of our admins.

## Development

1. Setup pnpm using corepack in your machine following instructions [here](https://pnpm.io/installation#using-corepack)
2. `mkdir -p lib` (required before first install — e2e apps reference this directory)
3. `pnpm install`
4. `pnpm run dev` uses Vite to serve the HTML files. Use it for development for a faster dev experience
5. `/playground` is setup for easier dev preview when developing on a single component rather than the component dump in index.html.
   For example, to preview masthead, navigate to http://localhost:5173/playground/Masthead.html 

### Recommended : Auto-generate boilerplate code

A simple plop generator is written to help kickstart component writing. On your terminal, run `npm run write:component`. This will generate the boilerplate code for the main component, its storybook template, test file and playground html file for dev preview.

**NOTE** Please add any sub-component manually

Alternatively, you can set up your files and folders manually. See the instructions below

### Folder Structure

Build new components in src folder. Create folder name according to the component you are building.
SCSS files specific to the component should be stored here. Create an entry point (index.ts) file per folder to export the components/classes and its types/interface

Place common/reusable functions and global stylings in utils folder

### Filename

Custom elements must be in kebab case. Prefix the files with sgds-\*.ts

## Testing

Unit test is written in typescript, compiled to javascript by rollup, dumped into test-outdir. The resulting test-outdir/\*\*.test.js files are run by web-test-runner. Configuration wise, rollup has plugins to convert sass files to css, but web-test-runner does not have great support for sass files atm. Hence, this approach was taken. See configurations in rollup.test.config.js and web-test-runner.config.mjs.

All test needs to pass in order for aws amplify deployment build to pass

### Run single test file

To run single test file, run the output javascript test file instead of the typescript file
`pnpm run test test-outdir/mainnav.test.js`

## E2E Tests

E2E tests live in `e2e/` and use Playwright to verify components across framework integration apps (Next.js, Nuxt, React, Vue, Angular).

### How it works

`pnpm e2e:generate` reads the component templates, CEM, and React exports to auto-generate framework-specific source files in `e2e/apps/`. These generated files are **committed to the repo** so the apps can build without running the generator first.

### When to regenerate

Run `pnpm e2e:generate` and commit the results whenever you change any of the following:

- **Storybook templates** — `stories/component-templates/<Component>/basic.js` (args, slots, props)
- **Component exports** — `src/components/index.ts` or `src/react/index.ts`
- **Custom Elements Manifest** — `custom-elements.json` (new/removed attributes, slots, events)

If you did not change any of the above, running `e2e:generate` should produce **zero file changes**. If it does produce unexpected diffs, it means the committed files are out of sync — regenerate and commit them.

### Running E2E tests

```bash
pnpm e2e:test       # generate, build apps, then run Playwright
pnpm e2e:test:ui    # same but with Playwright UI mode
```

## Storybook

To start the storybook server

1. `pnpm run build`

2. `pnpm run storybook`

The basic storybook documentation is auto-generated from the cem metadata. Write your basic template example inside `stories/component-templates/<Component>/basic.js`. Follow this template and be sure to export `args` and `Template`

```hbs
import { html } from "lit";

export const Template = args =>
      html`<sgds-{{kebabCase main-component-name}}></sgds-{{kebabCase main-component-name}}>`


export const args = {};

export const parameters= {};

```

Beyond basic template, any additional documentation and storybook template examples should go into `stories/component-templates/<Component>/additional.mdx file`.
This file will be concatenated with the basic template to give the final stories.mdx files

## Markdown files and README.md

.md files are located in docs folder. These markdown files are used in both Storybook and github's README.
Do not edit README.md file directly. Instead edit the markdown files in docs folder and run `npm run build:readme`. Note that Gulp-concat will combine the files in alphabetical order - name any new markdown files with this in mind.

## Output React components

- Using custom-elements-manifest/analzyer to obtain metadata info of the Lit components. Read more [here](https://custom-elements-manifest.open-wc.org/analyzer/getting-started/#how-it-works)

- Document your component class with the relevant [jsdoc tags](https://api-viewer.open-wc.org/docs/guide/writing-jsdoc/). See examples in Button, Masthead, Sidenav folder.

- `pnpm run build:react` runs the cem analyer which reads custom-elements-manifest.config.mjs file. This manifest file tells cem analyzer what files to process and generate the output file custom-elements.json. Script file in scripts/makeReact.mjs reads custom-elements.json file and outputs the react components of all components automatically using @lit/react.

- `src/react` and `custom-elements.json` are untracked and will be generated by CI github actions during build step `pnpm run build:lib`

- During rollup build step, the `src/react` folder is read and output in `lib/react` and the rest of the Lit components in `lib`

- React users should import as such :
  named exports when importing from whole library entry point
  `import {SgdsMasthead} from 'clk-web-components/react';`

- All steps in this section are included in `npm run build:lib`

## Deprecation

When removing or replacing a feature, follow this deprecation process to maintain backward compatibility and give consumers time to migrate.

### 1. Mark the feature as deprecated

Use `@deprecated` JSDoc with the version number and migration guidance:

```ts
// Property replacement
/** @deprecated since v3.5.6 — use `tone` instead. */
@property({ reflect: true }) variant: string;

// Slot replacement
/** @slot link - @deprecated since v3.3.2 — use `footer` slot instead. */

// Event replacement
/** @event sgds-files-selected - @deprecated since v3.19.0 — use `sgds-change` instead. */

// Entire component
/** @deprecated since v3.21.0 — use a native `<a>` element directly inside `<sgds-alert>` instead. */
```

### 2. Maintain backward compatibility

Deprecated features must continue to work until the next major version. Common patterns:

- **Property/attribute:** Keep the old property functional alongside the new one.
- **Event:** Emit both old and new events during the transition period.
- **CSS token:** Move to `src/themes/deprecated.css` and alias to the current token:

```css
/* Deprecated since v3.20.0 - Form Padding Inline */
--sgds-form-padding-inline-sm: var(--sgds-padding-2-xs);
```

- **Slot:** Support both old and new slot names via fallback logic.

### 3. Write an ADR (for significant deprecations)

For cross-cutting changes that affect multiple components (e.g., deprecating `brandHref` across nav components), write an Architecture Decision Record in `contributing/architecture-decision-record/`. See the existing ADR `deprecate-brandhref-for-slotted-anchor.md` as an example.

### 4. PR and release conventions

- Include "deprecat" in the PR title so the `deprecation` label is auto-applied by CI (e.g., `feat(button): deprecate href property`).
- Deprecations appear under the **Deprecated** section in GitHub releases.
- Deprecations are **minor** version bumps (non-breaking). Removals are **major** version bumps.

### 5. Storybook

Storybook stories should **not** demonstrate the deprecated way of using a feature. Always update stories to show the new, recommended usage. The `@deprecated` JSDoc tag will automatically add a deprecation badge to the property in the Storybook args table, so consumers are still informed about the change.

### 6. Unit tests

Do **not** remove unit tests for deprecated features. These tests ensure backward compatibility is maintained until the feature is removed in the next major version.

### 7. Removal timeline

Deprecated features are removed in the next **major** version. Until then, they must remain functional.

## Publishing (for admin only)

Library publication is performed in workflow by github actions. When ready for publishing, perform the following steps

##### Bump version

1. run `pnpm version <major|minor|path> `
   or for alpha releases
   `pnpm version <version-name>`
   **version number should observe SEMVER
   **this step will auto-generate a git tag on your local
2. `git push ` the changes

##### Generate Changelog

3. run `cz changelog` to update CHANGELOG.md file (ensure that you have set up [commitizen](https://commitizen-tools.github.io/commitizen/#installation) globally)
   \*\*`cz changelog` updates based on your local git tags
4. Push the changes

##### Push git tag

4. run `git tag` to check the newly generated git tag on local
5. `git push origin <newly-created-tag> `
   \*\* this triggers gh action workflow to publish the library to npm

##### Create a release

6. Manually create a release on github
