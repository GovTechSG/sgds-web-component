# SGDS Footer Component Skill

`<sgds-footer>` is the standard footer for Singapore Government digital services. It renders a structured footer with a bottom bar of mandatory links (Contact Us, Feedback, Report Vulnerability, Privacy Statement, Terms of Use), passed in through the `mandatory` slot, and supports optional site columns via `<sgds-footer-item>`.

No CSS styling modifications — custom properties and CSS parts are not exposed on this component.

## Usage Guideline

### When to use

- On every Singapore Government digital service page as the mandatory site footer.
- When the site requires the standard key links (Contact Us, Feedback, Report Vulnerability, Privacy Statement, Terms of Use).
- When the footer needs to include navigational site columns grouped by topic (e.g. Guides, Resources, About).
- When a portal description and brand heading above the footer columns is needed.

### When NOT to use

- As a section divider or content block within a page — it is a page-level structural component only.
- In email templates or non-web contexts where standard HTML footers apply.
- When the footer layout needs to deviate significantly from the SGDS standard — use the *(default)* slot for full control, but remain aligned to government branding guidelines.

## Behaviour

- Renders a two-part footer: an upper section with optional title, description, and site columns, and a lower bar with mandatory compliance links.
- The `mandatory` slot holds the bottom-bar links. Each `<sgds-link slot="mandatory">` automatically gets `size="sm"`, the tone that matches the footer, and `role="listitem"` (the links sit inside a list).
- If the `mandatory` slot is empty, the footer falls back to links built from the deprecated `*Href` props (default `"#"`). Always pass the links through the slot.
- `<sgds-footer-item slot="items">` renders a column with a heading (`title` slot) and `<sgds-link>` children.
- The `title` and `description` slots render above the columns in the upper section.
- The *(default)* slot replaces the entire column layout — use only when full custom control is needed.
- `copyrightLiner` sets the copyright entity name in the bottom bar; defaults to `"Government of Singapore"`.
- No custom events or public methods.

## Component Composition

**`title` slot** — the site or portal name as a heading element (e.g. `<h2 slot="title">Portal Name</h2>`).

**`description` slot** — a single short paragraph describing the portal's purpose.

**`mandatory` slot** — one `<sgds-link slot="mandatory"><a href="...">Label</a></sgds-link>` per key link, in this order: Contact Us, Feedback, Report Vulnerability, Privacy Statement, Terms of Use. Add FAQ or Sitemap the same way only when those pages exist. Do not set `size` or `tone` on these links; the footer sets them.

**`items` slot** — one `<sgds-footer-item slot="items">` per column. Inside each `<sgds-footer-item>`:
- `title` slot: the column heading (e.g. `<div slot="title">Guides</div>`)
- Default slot: `<sgds-link><a href="...">Label</a></sgds-link>` elements for column navigation links. Do not use bare `<a>` tags.

**Default slot (`<sgds-footer>`)** — full custom column layout that replaces the `items` slot entirely. Use only when the standard grid layout is insufficient; do not mix with `items` slot in the same footer.

**Avoid placing inside a footer:**
- Interactive components beyond navigation links — the footer is a navigation and compliance element
- Content that belongs in the page body — the footer is a page-level structural component, not a content container

## Advanced Considerations

- **Key links are mandatory**: Contact Us, Feedback, Report Vulnerability, Privacy Statement and Terms of Use must always point to the correct pages. Singapore Government standards require these links on every website footer. Report Vulnerability points to `https://www.tech.gov.sg/report-vulnerability/` and opens in a new tab.
- **FAQ and Sitemap are optional**: add them as extra `<sgds-link slot="mandatory">` elements only when the pages exist.
- **`*Href` props are deprecated (since v3.34.0)**: `contactHref`, `feedbackHref`, `faqHref`, `sitemapHref`, `privacyHref` and `termsOfUseHref` still work but are ignored once the `mandatory` slot has content. Do not use them in new code.
- ***(default)* slot overrides `items`**: placing content in the *(default)* slot replaces the auto-formatted `items` grid — do not mix both; use `items` slot for standard column layouts.
- **`copyrightLiner` override**: only change this for statutory boards or entities where the copyright is not "Government of Singapore" — verify with your agency's legal team.
- **Column link format**: each `<sgds-footer-item>` column uses `<sgds-link><a href="...">Label</a></sgds-link>` — do not use bare `<a>` tags directly.
- **`layout` prop for sidebar apps**: set `layout="sidebar"` when the footer sits alongside a collapsible or persistent `<sgds-sidebar>`. This adjusts `max-width` to match `.sgds-container-sidebar`. Overlay sidebars do not affect content width, so keep `layout="default"`.
- **`tone` prop for background styling**: use `tone="neutral"` for a light background that adapts to the current theme (day/night). The default `tone="fixed-dark"` renders the standard dark government footer. When `tone="neutral"`, all child links and text automatically switch to neutral/default colors.

## Edge Cases

- **Empty `mandatory` slot**: the footer falls back to the deprecated default links, which point to `"#"`. Always slot the key links with real URLs before deploying.
- **Bare `<a>` in the `mandatory` slot**: it is not styled and breaks the list structure. Always wrap the anchor in `<sgds-link>`.
- **No `items` and no *(default)* slot**: renders a footer with only the bottom compliance bar and no columns — valid for minimal footers.
- **`items` and *(default)* slot both provided**: the *(default)* slot wins and the `items` columns are not rendered — use only one approach per implementation.
- **Empty `<sgds-footer-item>`**: renders a column with a heading but no links — always include at least one `<sgds-link>` inside each `<sgds-footer-item>`.
- **Long column link lists**: all links render in a vertical stack; there is no built-in truncation — keep column link counts reasonable for readability.

## Quick Decision Guide

**Minimal footer (just the key links bar)?** → Use `<sgds-footer>` with only the `mandatory` slot links

**Add site column links?** → Use `<sgds-footer-item slot="items">` for each column

**Custom title or description above the columns?** → Use the `title` and `description` slots

**Full control over footer layout?** → Use the *(default)* slot — this overrides the `items` slot layout

**Light/neutral footer for sidebar apps?** → Use `tone="neutral" layout="sidebar"`

```html
<!-- Minimal footer with just the mandatory links -->
<sgds-footer>
  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Contact Us</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">FAQ</a></sgds-link>
  <sgds-link slot="mandatory"><a href="#">Sitemap</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://www.designsystem.tech.gov.sg/privacy/">Privacy Statement</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://www.designsystem.tech.gov.sg/privacy/">Terms of Use</a></sgds-link>
</sgds-footer>

<!-- Neutral tone footer for sidebar layouts -->
<sgds-footer tone="neutral" layout="sidebar">
  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Contact Us</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">FAQ</a></sgds-link>
  <sgds-link slot="mandatory"><a href="#">Sitemap</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://www.designsystem.tech.gov.sg/privacy/">Privacy Statement</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://www.designsystem.tech.gov.sg/privacy/">Terms of Use</a></sgds-link>
</sgds-footer>

<!-- Full footer with title, description, custom columns, and optional FAQ / Sitemap links -->
<sgds-footer>
  <h2 slot="title">Name of Portal</h2>
  <span slot="description">Brief description of the portal's purpose.</span>

  <sgds-footer-item slot="items">
    <div slot="title">Guides</div>
    <sgds-link><a href="/guides/getting-started">Getting Started</a></sgds-link>
    <sgds-link><a href="/guides/installation">Installation</a></sgds-link>
    <sgds-link><a href="/guides/migration">Migration Guide</a></sgds-link>
  </sgds-footer-item>

  <sgds-footer-item slot="items">
    <div slot="title">Resources</div>
    <sgds-link><a href="/resources/forms">Forms</a></sgds-link>
    <sgds-link><a href="/resources/templates" target="_blank">Templates</a></sgds-link>
  </sgds-footer-item>

  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Contact Us</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></sgds-link>
  <sgds-link slot="mandatory"><a href="/faq">FAQ</a></sgds-link>
  <sgds-link slot="mandatory"><a href="/sitemap">Sitemap</a></sgds-link>
  <sgds-link slot="mandatory"><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link>
  <sgds-link slot="mandatory"><a href="/privacy">Privacy Statement</a></sgds-link>
  <sgds-link slot="mandatory"><a href="/terms-of-use">Terms of Use</a></sgds-link>
</sgds-footer>
```

## API Summary

### `<sgds-footer>`

| Attribute | Type | Default | Purpose |
|---|---|---|---|
| `contactHref` | string | `"#"` | **Deprecated since v3.34.0**: use the `mandatory` slot. URL for the Contact link |
| `feedbackHref` | string | `"#"` | **Deprecated since v3.34.0**: use the `mandatory` slot. URL for the Feedback link |
| `faqHref` | string | `""` | **Deprecated since v3.34.0**: use the `mandatory` slot. URL for the FAQ link |
| `sitemapHref` | string | `""` | **Deprecated since v3.34.0**: use the `mandatory` slot. URL for the Sitemap link |
| `privacyHref` | string | `"#"` | **Deprecated since v3.34.0**: use the `mandatory` slot. URL for the Privacy Statement link |
| `termsOfUseHref` | string | `"#"` | **Deprecated since v3.34.0**: use the `mandatory` slot. URL for the Terms of Use link |
| `copyrightLiner` | string | `"Government of Singapore"` | Copyright entity name shown in the footer bottom bar |
| `layout` | `"default"` \| `"sidebar"` | `"default"` | Sets the layout context. Use `"sidebar"` when the footer is alongside a collapsible or persistent sidebar. Overlay sidebars should use `"default"` |
| `tone` | `"fixed-dark"` \| `"neutral"` | `"fixed-dark"` | Sets the color tone. Use `"neutral"` for a light, theme-adaptive background (e.g. sidebar layouts). Default renders the standard dark footer |

## Slots

### `<sgds-footer>`

| Slot | Purpose |
|---|---|
| `title` | Site or portal name heading |
| `description` | Brief portal description |
| `items` | `<sgds-footer-item>` column elements (auto-formatted in a grid) |
| `mandatory` | `<sgds-link>` elements for the bottom-bar key links (size, tone and list semantics applied automatically) |
| *(default)* | Full custom footer body — overrides the `items` slot layout |

### `<sgds-footer-item>`

| Slot | Purpose |
|---|---|
| `title` | Column heading (e.g. `<div slot="title">Column Name</div>`) |
| *(default)* | `<sgds-link>` elements for the column links |

## Events

None.

---

**For AI agents**:
1. Always pass the five key links (Contact Us, Feedback, Report Vulnerability, Privacy Statement, Terms of Use) as `<sgds-link slot="mandatory">` elements with real URLs. Never use the deprecated `*Href` props.
2. Use `<sgds-footer-item slot="items">` for each column; place `<sgds-link>` elements inside for navigation links.
3. The *(default)* slot replaces the entire `items` layout — use only when custom column styling is required.
4. `copyrightLiner` defaults to `"Government of Singapore"` — override only for statutory boards with different copyright entities.
5. There are no custom events or public methods on this component.
6. When generating a sidebar app layout (collapsible or persistent `<sgds-sidebar>`), always add `layout="sidebar"` and `tone="neutral"` to `<sgds-footer>`. For overlay sidebars or layouts without a sidebar, omit the attribute or use `layout="default"`.
7. `tone="neutral"` renders a light, theme-adaptive footer — it automatically adjusts colors for day/night mode. Use this for internal apps or sidebar layouts where the dark footer is too heavy.
