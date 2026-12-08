# SGDS Status Dot Component Skill

`<sgds-status-dot>` is a small, circular indicator that conveys notifications or status information.

No CSS styling modifications — custom properties and CSS parts are not exposed on this component.

## Usage Guideline

### When to use

- To indicate a semantic status such as danger, success, neutral, warning, or accent.
- To convey an action result or state with an icon (e.g. `xcircle-fill` for error, `check-circle-fill` for success).
- As a companion indicator alongside avatars, usernames, or list items.
- Inside `<sgds-badge>` to pair a status dot with a text label.

### When NOT to use

- When you need a text label with the indicator — use `<sgds-badge>` instead.
- For loading states — use `<sgds-spinner>`.
- As a standalone interactive element — the status dot is purely presentational and has no click or focus behaviour.

## Behaviour

- `tone` controls the colour of the dot or icon.
- `iconName` controls whether a plain dot or an icon is rendered.
- **Dot (default)**: when `iconName` is not set, renders an 8×8px solid circle coloured by `tone`.
- **Icon**: when `iconName` is set, renders an `<sgds-icon>`. Always use icon names ending with `-fill` (e.g. `xcircle-fill`, `check-circle-fill`).
- The component has no slots, events, or public methods.
- Colours adapt automatically to day/night theme via semantic tokens.

## Advanced Considerations

- **Theme-aware colours**: all tones use semantic colour tokens (`--sgds-danger-surface-default`, `--sgds-success-surface-default`, `--sgds-surface-subtle`, `--sgds-warning-surface-default`, `--sgds-accent-surface-default`) that respond to day/night mode automatically.
- **Accessibility**: each dot or icon container has `role="img"` and `aria-label` (set to the `tone` value for dots, or the `iconName` value for icons). Ensure the surrounding context also conveys meaning — do not rely on colour alone.
- **Inline composition**: the component uses `display: inline-flex`, making it easy to place beside text or inside flex containers.

## Edge Cases

- **No tone specified**: defaults to `accent`.
- **No iconName specified**: renders a plain dot.
- **Invalid tone value**: renders as a plain dot with the default `--sgds-surface-subtle` background.
- **Invalid iconName**: if the icon name is not in the registry, nothing will visually appear. Check the icon registry for valid names.

## Quick Decision Guide

**Which tone?**
- Error / critical / blocked → `danger`
- Completed / active / available → `success`
- Inactive / disabled / default → `neutral`
- Caution / pending / needs attention → `warning`
- Informational / highlight → `accent`

```html
<!-- Dot tones -->
<sgds-status-dot tone="danger"></sgds-status-dot>
<sgds-status-dot tone="success"></sgds-status-dot>
<sgds-status-dot tone="neutral"></sgds-status-dot>
<sgds-status-dot tone="warning"></sgds-status-dot>
<sgds-status-dot tone="accent"></sgds-status-dot>

<!-- With icons (use -fill icon names) -->
<sgds-status-dot iconName="xcircle-fill" tone="danger"></sgds-status-dot>
<sgds-status-dot iconName="check-circle-fill" tone="success"></sgds-status-dot>
<sgds-status-dot iconName="exclamation-triangle-fill" tone="warning"></sgds-status-dot>
```

## API Summary

| Attribute | Type | Default | Purpose |
|---|---|---|---|
| `tone` | `danger \| success \| neutral \| warning \| accent` | `accent` | Controls the colour of the dot or icon |
| `iconName` | `string \| undefined` | `undefined` | When set, renders an `<sgds-icon>` instead of a plain dot. Use `-fill` icon names. |

## Slots

None.

## Events

None.

---

**For AI agents**:
1. `tone` controls colour; `iconName` controls whether a dot or icon is rendered.
2. When `iconName` is not set, a plain coloured dot is rendered. When set, a circle with an `<sgds-icon>` is rendered.
3. There are no slots, events, or public methods on this component.
4. Always pair the status dot with a text label or `aria-label` for accessibility — the dot alone does not convey meaning to screen readers.
5. Always use `-fill` icon names (e.g. `xcircle-fill`, `check-circle-fill`).
