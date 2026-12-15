---
name: component-authoring
description: End-to-end workflow for composing or extending an SGDS web component. Use this skill whenever the user says "create a new component", "build a new sgds-* element", "add a feature to an existing component", "I want to contribute a component", or asks how to structure, scaffold, test, or write a Lit component for the design system. Also apply when the user asks about TDD workflow, code conventions, or ADRs in the context of component development.
metadata:
  author: singapore-design-system
  version: "0.0.0"
  internal: true
---

# Component Authoring

A guided workflow for building or extending SGDS web components correctly.

---

## Step 1 — Clarify scope

Before writing any code, ask the author:

> **Is this a new component, or a feature/fix on an existing component?**

- **New component** → proceed to Step 2 (scaffold first)
- **Existing component** → skip scaffolding, go straight to Step 3 (TDD)

---

## Step 2 — Scaffold (new components only)

Plop generates the boilerplate source, test, and story files. Because plop is an interactive CLI, **the author must run this command themselves** in their terminal:

```bash
pnpm run write:component
```

Tell the author to run the command and follow the prompts (component name, etc.). Once plop finishes, it will have generated:

```
src/components/<ComponentName>/
  sgds-<component-name>.ts     # LitElement source
  <component-name>.css         # Component styles

test/
  <component-name>.test.ts     # Unit test file

stories/component-templates/<ComponentName>/
  basic.js                     # Base Storybook template
  additional.stories.js        # Additional story variants
  additional.mdx               # Story documentation
```

Do not hand-create these files — always use plop to stay consistent with the project structure.

---

## Step 3 — TDD: red → green

Follow a strict test-first workflow. **Never write implementation before a failing test.**

### 3a. Write a failing test (red)

Open the generated test file and write a test for the behaviour you are about to implement. The author runs the test suite and confirms it fails:

```bash
pnpm test
```

The test must be **red** before any implementation code is written.

### 3b. Testing conventions

Read `CODE_CONVENTIONS.md → ## Testing` before writing any test. Key rules:

- **Use optional chaining (`?.`), never non-null assertions (`!`).** The linter forbids `!`. Always use `el.shadowRoot?.querySelector(...)` not `el.shadowRoot!.querySelector(...)`.
- **Test DOM outcomes, not class internals.** Assert CSS classes, attributes, and rendered elements — never `@state()` fields prefixed with `_`.
- **Public methods and properties may be tested directly.** No `_` prefix, no `private`/`protected` modifier = public API = valid to assert.

```typescript
// Bad — internal state
expect(item._selected).to.be.true;

// Good — DOM outcome
expect(item.shadowRoot?.querySelector(".sidebar-item")).to.have.class("active");

// Good — public API
expect(group.showMenu).to.be.true;
```

### 3c. Write the implementation (green)

Write the minimum implementation to make the test pass. Re-run:

```bash
pnpm test
```

Confirm the test is now **green** before moving on to the next behaviour.

---

## Step 4 — Follow code conventions and ADRs during development

Read `CODE_CONVENTIONS.md` while writing component code. Key rules to check:

- **Naming**: all internal methods and `@state()` fields must be prefixed with `_`
- **Access modifiers**: use `private`/`protected`/`public` on all methods; `@watch`-decorated methods have no access modifier (TypeScript constraint)
- **`@property` decorators**: must have a jsdoc block above each one
- **Events**: use custom events with the `sgds-` prefix (e.g. `sgds-change`)
- **Queries**: use slot-based querying, not `querySelectorAll("sgds-*")` tag names

Also read the Architecture Decision Records in `contributing/architecture-decision-record/` before making structural decisions. These encode resolved tradeoffs for the project:

| ADR | When to read |
|-----|-------------|
| `slotchange-vs-firstupdated-for-slot-attribute-setting.md` | Whenever you need to react to slotted children |
| `ssr-prop-slot-detection.md` | If the component detects slot content to toggle behaviour |
| `force-slotchange-event-ssr.md` | SSR / hydration slot edge cases |
| `reduce-host-styling.md` | When styling the host element |
| `custom-validation.md` | Form components with validation |
| `automated-icon-conversion.md` | Adding or modifying icons |
| `ssr-single-template-responsive-components.md` | Components with responsive mobile/desktop layouts |
| `ssr-client-api-guards.md` | Any `render()` path that touches browser APIs |

### SSR-first component design

All SGDS components must be SSR-safe. Read the [SSR-first principles reference](references/ssr-first-principles.md) for detailed patterns and examples. The four rules to follow:

1. **Single-template rendering** — `render()` must return the same DOM structure regardless of viewport. Never use JS breakpoint detection to choose between templates.
2. **CSS-first visibility** — Always render the full DOM; use CSS media queries to show/hide elements per viewport. JS breakpoint detection is only for behavioral differences (click handlers, Floating UI), never for template selection.
3. **Deferred slot detection** — Use SSR indicator properties (e.g. `hasProfileSlot`) instead of `HasSlotController` during SSR. Defer real slot checks to `updated()` after hydration.
4. **Client API guards** — Restrict `window`, `document`, and DOM traversal to client-only hooks (`connectedCallback()`, `firstUpdated()`, event handlers). Guard any browser API in `render()` paths with `this.ssr` or `this.hasUpdated`.

---

## Step 5 — Update oobee accessibility tests (if HTML structure changed)

If your changes affect the HTML structure of the component's **light DOM or shadow DOM** (e.g., new slots, changed element roles, added/removed ARIA attributes, restructured markup), update the corresponding axe-core a11y test file:

```
test/a11y/axe-core/<component-name>.a11y.test.ts
```

Each test renders HTML snippets that exercise the component's accessible markup. Add or update test cases to cover the new structure. Then regenerate the oobee HTML files:

```bash
node scripts/generate-oobee-html.mjs
```

This extracts the `html\`` snippets from axe-core tests into `test/a11y/oobee/` for the oobee accessibility scanner (`pnpm test:a11y`).

**When to update:** any change that alters rendered HTML — new elements, changed roles/ARIA, restructured slots, added/removed attributes that affect accessibility.

**When to skip:** pure styling changes, internal logic changes, or property additions that don't affect the rendered DOM structure.

---

## Step 6 — Preview in Playground

While developing, create a playground HTML file to get a live visual check outside of Storybook. Playground files are flat HTML files at the root of `playground/` — one per component:

```
playground/<ComponentName>.html
```

Plop does not generate this file — create it manually. Look at an existing file (e.g. `playground/Badge.html`) as a reference for the import and markup pattern. Iterate between implementation, tests, and playground until the component behaves correctly.

---

## Step 7 — Build

When development is complete, build the library to update the compiled output in `lib/`:

```bash
pnpm build
```

Confirm the build passes before proceeding.

---

## Step 8 — Storybook stories (prompt the author)

When the author signals development is complete, ask:

> **Do you want to write Storybook stories for this component?**

If yes, use the `storybook-stories` skill — it covers the `basic.js` / `additional.stories.js` / `additional.mdx` pattern and the file-concatenation behaviour that makes `Template` available without imports.
