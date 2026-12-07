# SGDS Status Dot Component Skill

`<sgds-status-dot>` is a small, circular indicator that conveys notifications or status information.

No CSS styling modifications — custom properties and CSS parts are not exposed on this component.

## Usage Guideline

### When to use

- To indicate a user's availability or presence status (busy, online, offline, away).
- To convey an action result or state with an icon (cross for error/removed, check for success/confirmed, add for available action).
- As a companion indicator alongside avatars, usernames, or list items.
- Inside `<sgds-badge>` to pair a status dot with a text label.

### When NOT to use

- When you need a text label with the indicator — use `<sgds-badge>` instead.
- For loading states — use `<sgds-spinner>`.
- As a standalone interactive element — the status dot is purely presentational and has no click or focus behaviour.

## Behaviour

- `indicator` controls both the colour and whether an icon is rendered.
- **Dot indicators** (`busy`, `online`, `offline`, `away`): render an 8×8px solid circle with a semantic colour.
- **Icon indicators** (`cross`, `check`, `add`): render a 12×12px circle containing an SVG icon.
- The component has no slots, events, or public methods.
- Colours adapt automatically to day/night theme via semantic tokens.

## Advanced Considerations

- **Theme-aware colours**: all indicators use semantic colour tokens (`--sgds-danger-surface-default`, `--sgds-success-surface-default`, `--sgds-surface-subtle`, `--sgds-warning-surface-default`, `--sgds-surface-emphasis`) that respond to day/night mode automatically.
- **Accessibility**: the status dot is a purely visual indicator. Ensure the surrounding context (e.g. text label, `aria-label` on a parent) conveys the status to assistive technologies — do not rely on colour alone.
- **Inline composition**: the component uses `display: inline-flex`, making it easy to place beside text or inside flex containers.

## Edge Cases

- **No indicator specified**: defaults to `busy` (red dot).
- **Invalid indicator value**: renders as a plain dot with the default `--sgds-surface-subtle` background.

## Quick Decision Guide

**Which indicator?**
- User is busy / do not disturb → `busy`
- User is available / active → `online`
- User is not available / disconnected → `offline`
- User is idle / stepped away → `away`
- Error / removed / rejected → `cross`
- Success / confirmed / completed → `check`
- Available action / can be added → `add`

```html
<!-- Dot indicators -->
<sgds-status-dot indicator="busy"></sgds-status-dot>
<sgds-status-dot indicator="online"></sgds-status-dot>
<sgds-status-dot indicator="offline"></sgds-status-dot>
<sgds-status-dot indicator="away"></sgds-status-dot>

<!-- Icon indicators -->
<sgds-status-dot indicator="cross"></sgds-status-dot>
<sgds-status-dot indicator="check"></sgds-status-dot>
<sgds-status-dot indicator="add"></sgds-status-dot>
```

## API Summary

| Attribute | Type | Default | Purpose |
|---|---|---|---|
| `indicator` | `busy \| online \| offline \| away \| cross \| check \| add` | `busy` | Controls colour and icon rendering |

## Slots

None.

## Events

None.

---

**For AI agents**:
1. `indicator` is the only property — it controls both colour and whether an icon is shown.
2. Dot indicators (`busy`, `online`, `offline`, `away`) render a plain coloured circle; icon indicators (`cross`, `check`, `add`) render a circle with an SVG icon inside.
3. There are no slots, events, or public methods on this component.
4. Always pair the status dot with a text label or `aria-label` for accessibility — the dot alone does not convey meaning to screen readers.
