# SGDS Avatar Component Skill

`<sgds-avatar>` displays a user's profile image, initials, or a default person icon. Use it to represent users or entities in lists, cards, navigation bars, and other UI surfaces.

`<sgds-avatar-group>` groups multiple avatars with an overlapping layout and shows a +N overflow counter when more than 5 avatars are provided.

No CSS styling modifications — custom properties and CSS parts are not exposed on this component.

## Usage Guideline

### When to use

- To represent a user or entity visually (profile pictures, participant lists, comment authors).
- In navigation bars, sidebars, or headers to show the current user.
- In lists or tables alongside names to aid visual scanning.
- Grouped to show multiple participants (e.g. assignees on a task, team members).

### When NOT to use

- For decorative images unrelated to a person or entity — use `<img>` instead.
- For logos or brand marks — use `<sgds-icon>` or a plain image.
- When the user's identity is not relevant to the context.

## Behaviour

- Three display variants: `default` (person icon), `image` (user photo), and `initials` (1–2 character text).
- Five sizes from `2-xs` (24px) to `lg` (56px); `md` (48px) is the default.
- Eight tone options for the `initials` variant: `blue`, `green`, `red`, `yellow`, `purple`, `cyan`, `white` (default), `black`.
- `outlined` style available for all tones — renders a tinted background with a toned border instead of a solid fill.
- `tooltipText` prop — highly recommended when there is no visible label identifying the avatar. Wraps the avatar in an `<sgds-tooltip>` that appears above on hover/focus.
- Optional status indicator via the `indicator` slot — positioned at `top-right` (default) or `bottom-right`. When using `<sgds-status-dot>` with an `iconName`, only circle icons are currently supported (e.g. `xcircle-fill`, `check-circle-fill`, `exclamation-circle-fill`).
- Clickable via the `anchor` slot — place an `<a>` element inside to make the avatar a link with hover/focus overlay effects.
- `disabled` state dims the avatar and prevents interaction.
- Avatar group displays up to 5 avatars and shows a `+N` overflow counter for the rest. The group forwards the `outlined` prop to all children.

## Advanced Considerations

- **Image fallback**: there is no built-in fallback when `src` fails to load — ensure image URLs are valid or switch to `initials` or `default` variant as a fallback strategy.
- **Initials length**: minimum 1 character, maximum 2 characters. Characters are uppercased automatically.
- **Tooltip**: the `tooltipText` prop embeds an `<sgds-tooltip>` inside the shadow DOM — no need to wrap the avatar in an external tooltip. Highly recommended when the avatar has no accompanying visible label.
- **Anchor slot accessibility**: always provide `aria-label` on the anchor element since the link covers the entire avatar surface.
- **Group ordering**: avatars in a group are stacked left-to-right with ascending z-index — the last visible avatar appears on top.
- **Icon sizing**: the internal icon automatically maps to the correct `<sgds-icon>` size for each avatar size — do not override it.

## Edge Cases

- **Empty initials**: if `variant="initials"` but `initials` is empty, the avatar renders an empty circle — always provide initials text.
- **Missing image**: a broken `src` URL shows a broken image icon — provide a fallback or validate the URL.
- **Group with 1 avatar**: works but the overlapping layout is unnecessary — use a standalone avatar instead.
- **Disabled + clickable**: `disabled` prevents pointer events, so the anchor slot link will not be clickable.
- **Tooltip on disabled**: the tooltip still appears on disabled avatars since it wraps the entire avatar container.

## Quick Decision Guide

**Which `variant`?**
- User has a profile photo → `variant="image"`
- User has no photo but you know their name → `variant="initials"`
- Generic placeholder / unknown user → omit `variant` (default shows person icon)

**Which `size`?**
- Inline with text / compact lists → `2-xs` (24px) or `xs` (32px)
- Default / general use → `md` (48px)
- Prominent / hero placement → `lg` (56px)

**Which `tone`?**
- Neutral / default → `white` (default)
- Distinguish multiple users → assign different tones (`blue`, `green`, `red`, etc.)

**Filled or outlined?**
- Default emphasis → omit `outlined`
- Softer / secondary emphasis → add `outlined`

**Need a tooltip?**
- Highly recommended when there is no visible label — add `tooltiptext="User Name"` to show the user's name on hover

```html
<!-- Icon variant (default) with tooltip -->
<sgds-avatar tooltiptext="Unknown user"></sgds-avatar>

<!-- Image variant -->
<sgds-avatar variant="image" src="photo.jpg" alt="Jane Smith" tooltiptext="Jane Smith"></sgds-avatar>

<!-- Initials variant with blue tone -->
<sgds-avatar variant="initials" initials="AV" tone="blue" tooltiptext="Alex Volkov"></sgds-avatar>

<!-- Outlined initials -->
<sgds-avatar variant="initials" initials="AV" tone="blue" outlined tooltiptext="Alex Volkov"></sgds-avatar>

<!-- With status indicator -->
<sgds-avatar tooltiptext="Online">
  <sgds-status-dot slot="indicator" tone="success"></sgds-status-dot>
</sgds-avatar>

<!-- Clickable avatar -->
<sgds-avatar variant="image" src="photo.jpg" alt="Jane" tooltiptext="View profile">
  <a slot="anchor" href="/profile" aria-label="View Jane's profile"></a>
</sgds-avatar>

<!-- Avatar group -->
<sgds-avatar-group>
  <sgds-avatar variant="initials" initials="A1" tone="purple" tooltiptext="Alice"></sgds-avatar>
  <sgds-avatar variant="initials" initials="A2" tone="blue" tooltiptext="Bob"></sgds-avatar>
  <sgds-avatar variant="initials" initials="A3" tone="green" tooltiptext="Charlie"></sgds-avatar>
</sgds-avatar-group>

<!-- Avatar group outlined -->
<sgds-avatar-group outlined>
  <sgds-avatar variant="initials" initials="A1" tone="purple" tooltiptext="Alice"></sgds-avatar>
  <sgds-avatar variant="initials" initials="A2" tone="blue" tooltiptext="Bob"></sgds-avatar>
</sgds-avatar-group>

<!-- Disabled avatar -->
<sgds-avatar disabled tooltiptext="Inactive user"></sgds-avatar>
```

## API Summary

### `<sgds-avatar>`

| Attribute | Type | Default | Purpose |
|---|---|---|---|
| `variant` | `default \| image \| initials` | `default` | Content type displayed inside the avatar |
| `size` | `2-xs \| xs \| sm \| md \| lg` | `md` | Avatar dimensions (24px → 56px) |
| `tone` | `blue \| green \| red \| yellow \| purple \| cyan \| white \| black` | `white` | Background tone (initials variant only) |
| `outlined` | boolean | `false` | Renders outlined style instead of filled |
| `initials` | string | `""` | Initials text for `variant="initials"`. Minimum 1 character, maximum 2 characters. |
| `src` | string | `""` | Image URL for `variant="image"` |
| `alt` | string | `""` | Alt text for the image |
| `disabled` | boolean | `false` | Dims the avatar and prevents interaction |
| `indicatorPosition` | `top-right \| bottom-right` | `top-right` | Position of the status indicator slot |
| `tooltipText` | string | `""` | Text shown in a tooltip above the avatar on hover. Highly recommended when no visible label accompanies the avatar. |

### `<sgds-avatar-group>`

| Attribute | Type | Default | Purpose |
|---|---|---|---|
| `outlined` | boolean | `false` | Forwards outlined style to all child avatars |

## Slots

### `<sgds-avatar>`

| Slot | Purpose |
|---|---|
| `indicator` | Indicator (status dot, badge) positioned on the avatar |
| `anchor` | An `<a>` element to make the avatar clickable. Always include `aria-label`. |

### `<sgds-avatar-group>`

| Slot | Purpose |
|---|---|
| *(default)* | The `<sgds-avatar>` elements to display in the group |

## Events

None — avatar does not emit custom events.

## Public Methods

None.

---

**For AI agents**:
1. Always include `tooltiptext` on avatars — it provides essential context on hover, especially for `default` and `image` variants where the user's identity is not visible as text.
2. For `variant="image"`, always set both `src` and `alt` — `alt` is used for accessibility and as the `aria-label` when no anchor is present.
3. Initials must be 1–2 characters only. Characters are uppercased automatically.
4. In avatar groups, all children should use the same `size` — mixing sizes produces inconsistent overlap spacing.
5. The `anchor` slot `<a>` must include `aria-label` since the link covers the entire avatar with no visible text.
6. The `tooltipText` prop renders an internal `<sgds-tooltip>` — do not wrap the avatar in an external `<sgds-tooltip>` as well.
7. Avatar group shows max 5 avatars with a `+N` counter — this limit is not configurable.
8. The `outlined` prop on `<sgds-avatar-group>` is forwarded to all child avatars — do not set `outlined` on individual children when using the group prop.
9. When slotting `<sgds-status-dot>` with an `iconName` into the avatar's `indicator` slot, only circle icons are currently supported (e.g. `xcircle-fill`, `check-circle-fill`, `exclamation-circle-fill`).
