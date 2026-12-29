# SGDS Tile Component Skill

`<sgds-tile>` is a card-like container that pairs media, a title and a description. It has two behaviours chosen by `variant`: an **action tile** (`button`, the default) that is a native `<button>`, and a **selection tile** (`checkbox`, `radio` or `switch`) that shows that control on the right and toggles `checked`. Checkbox and radio tiles take part in forms. A switch tile does not, like `<sgds-switch>`. `<sgds-tile-group>` groups tiles, sets the `variant`, `size` and `orientation` of every tile, and for `checkbox` and `radio` groups acts as one validated form control with a label, hint text and an error message.

No CSS styling modifications — custom properties and CSS parts are not exposed on these components. The title and description typography is fixed and cannot be overridden by slotted content.

## Usage Guideline

### When to use

- **Action tile** — when a whole card is a single clickable choice that runs an action (for example "Apply for a grant" or "Start a new application").
- **Selection tile** — when the options need more than a one-line label, such as an icon or image, a title and a description (for example choosing a plan or a set of add-ons).
- `<sgds-tile-group variant="radio">` for choosing exactly one tile, and `<sgds-tile-group variant="checkbox">` for choosing several.

### When NOT to use

- For short text-only options → use `<sgds-radio-group>` or `<sgds-checkbox-group>`.
- For navigation to a page → use `<sgds-card>` with a stretched link, or `<sgds-link>`.
- For an immediate on/off setting with no surrounding card → use `<sgds-switch>`.
- **Do not put links, buttons or any other focusable content inside a tile.** The tile itself is the interactive element (`role` of button, checkbox, radio or switch), and nested interactive content fails the `nested-interactive` accessibility rule.

## Behaviour

- The tile is a native `<button>`, and the whole tile is the click target and the focus target. The checkbox, radio or switch drawn inside is display only.
- **Enter and Space** activate every variant. A radio tile can be checked but not unchecked by the user.
- A selected tile is drawn in its selected style. This applies to every variant, set with `checked`.
- An invalid tile (with `hasFeedback`) shows the invalid style. The tile has no error text. Use `<sgds-tile-group>` for an error message.
- A disabled tile is not focusable and emits no event.
- **Action tile**: listen to the native `click` event, which also fires for Enter and Space. There is no `sgds-click` event. `checked` only sets the selected style and `aria-pressed="true"`, so the consumer decides when, usually from `click`. It never submits a value.
- **Selection tile**: a `<button>` with the `checkbox`, `radio` or `switch` role. It toggles on click and emits `sgds-change`. A native `click` still fires too.
- **Checkbox and radio tiles** are form controls with `required` validation. They submit `value` (default `"on"`) under `name` only while checked.
- **Switch tile** is not a form control, like `<sgds-switch>`: it has no `name`, never submits a value, has no validation, and ignores `required`, `noValidate`, `hasFeedback` and `value`. Listen to `sgds-change` and read `checked`, and mirror it to a hidden input if the form needs it.
- The `title` slot sits inside a button, so pass plain text or an inline element, not a heading.
- In `<sgds-tile-group>`, the group's `variant` decides the mode. `radio` is single select (value is one string, arrow keys move and select, Tab and Shift+Tab enter and leave the group on one tile, as native radios do). `checkbox` is multi select (value is the checked values joined with `;`). `switch` is multi select too, but not a form control: the group tracks `value` and emits `sgds-change`, and submits nothing, has no validation and ignores `required`. `button` holds action tiles: no `value`, no validation, the tiles are native buttons that emit `click` and keep their own `checked` style.
- In `<sgds-tile-group>`, `hintText` is rendered in the label row above the tiles and is always visible. The error message appears separately below the tiles.
- A group validates when focus leaves it, on form submit and when the user changes the selection.

## Advanced Considerations

- **Every tile in a group needs a `value`.** The group tracks its tiles by value. With no group `value`, the group takes its initial value from the tiles marked `checked`.
- **The group owns the variant, so variants are never mixed.** Set `variant` on the group (default `button`, as on a tile), not on its tiles. A `variant` set on a tile in a group is overridden. A tile taken out of a group is standalone again and can be set freely.
- **`required` belongs on the group.** `required` on a tile inside a group is unset with an error.
- **`hasFeedback` is a boolean** on both `<sgds-tile>` and `<sgds-tile-group>`. On a group it overrides `hasFeedback` on its tiles.
- **The group's `sgds-change` replaces each tile's.** The tile's own `sgds-change` is stopped at the group, so a listener on the group gets one event with `{ value }`.
- **`disabled` on a group** disables its tiles. Enabling the group again enables only the tiles it disabled.
- **Selected action tile and screen readers**: `aria-pressed="true"` is set only while selected. A deselected action tile reads as a plain button.
- **Layout**: by default the tiles are in a row and the media of each is above its text. `stacked` puts the tiles in a column, with the media of each beside its text.
- **The group owns the tile layout.** `variant`, `size` and `stacked` on the group are applied to every tile, and `variant`, `size` and `orientation` on a tile in a group are overridden. Set them on the group, not on its tiles. A standalone `<sgds-tile>` keeps full control of `variant`, `size`, `orientation`, `checked` and its other props.
- **Size**: `lg` (default) or `md`. `md` is more compact: less padding and spacing, and smaller text. The checkbox or radio inside the tile follows the size.

## Edge Cases

- **Radio tiles outside a group** do not exclude each other. Wrap them in `<sgds-tile-group>`.
- **A tile inside a link or a focusable container still works.**
- **`checked` on a `button` or `switch` tile** never submits a form value.
- **Tile with no title**: the title area is hidden.
- **Required group, nothing selected, focus leaves**: the group becomes invalid. Moving focus between its own tiles does not.

## Quick Decision Guide

**Clickable card that runs an action?** → `<sgds-tile>` (no `variant`) and listen to `click`

**Choose one of several rich options?** → `<sgds-tile-group>` with `<sgds-tile>`

**Choose several rich options?** → `<sgds-tile-group>` with `<sgds-tile>`

**A single card with a switch?** → `<sgds-tile variant="switch">`. **Several switch cards?** → `<sgds-tile-group variant="switch">`. Switch tiles are never submitted with forms.

**Media beside the text instead of above it?** → `orientation="horizontal"` (in a group, `stacked`)

**Smaller tile?** → `size="md"` (in a group, set it on the group)

**Show the selected style on an action tile?** → Set `checked` yourself from `click`

```html
<!-- Action tile -->
<sgds-tile id="apply">
  <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
  <span slot="title">Apply for a grant</span>
  Start a new application
</sgds-tile>
<script>
  document.getElementById("apply").addEventListener("click", () => {
    console.log("tile activated");
  });
</script>

<!-- Selected style on an action tile, toggled by the consumer -->
<sgds-tile id="filter" checked>
  <span slot="title">Open cases</span>
  Show only open cases
</sgds-tile>
<script>
  const filter = document.getElementById("filter");
  filter.addEventListener("click", () => (filter.checked = !filter.checked));
</script>

<!-- Single select group with validation -->
<sgds-tile-group
  variant="radio"
  label="Choose a plan"
  hintText="Select one plan"
  name="plan"
  required
  hasFeedback
  invalidFeedback="Please select a plan"
>
  <sgds-tile value="basic">
    <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
    <span slot="title">Basic</span>
    For individuals
  </sgds-tile>
  <sgds-tile value="premium">
    <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
    <span slot="title">Premium</span>
    For organisations
  </sgds-tile>
</sgds-tile-group>

<!-- Multi select group with a pre-selected value -->
<sgds-tile-group variant="checkbox" label="Choose add-ons" name="addons" value="support;backup">
  <sgds-tile value="support"><span slot="title">Support</span>Help at any hour</sgds-tile>
  <sgds-tile value="backup"><span slot="title">Backup</span>Daily backups</sgds-tile>
  <sgds-tile value="analytics"><span slot="title">Analytics</span>Usage reports</sgds-tile>
</sgds-tile-group>

<!-- Standalone switch tile: not a form control, listen to sgds-change -->
<sgds-tile variant="switch">
  <span slot="title">Notifications</span>
  Email me about updates
</sgds-tile>

<!-- Listen to group change -->
<script>
  document.querySelector("sgds-tile-group").addEventListener("sgds-change", e => {
    console.log("Group value:", e.detail.value);
  });
</script>
```

## API Summary

### `<sgds-tile>`

| Attribute     | Type                                            | Default      | Purpose                                                                                                                                                                        |
| ------------- | ----------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `variant`     | `"button" \| "checkbox" \| "radio" \| "switch"` | `"button"`   | `button` is an action tile. The others are selection tiles that show that control on the right. Only `checkbox` and `radio` are form controls.                                 |
| `size`        | `"lg" \| "md"`                                  | `"lg"`       | `lg` has more padding, space between elements and larger text than `md`. Set by the group when in a group.                                                                     |
| `orientation` | `"vertical" \| "horizontal"`                    | `"vertical"` | `vertical` places the media above the text. `horizontal` places it beside the text. Set by the group from `stacked` when in a group.                                           |
| `checked`     | boolean                                         | `false`      | Selected state. Checks the control of a selection tile.                                                                                                                        |
| `disabled`    | boolean                                         | `false`      | Disables the tile: it is not focusable and emits no events.                                                                                                                    |
| `name`        | string                                          | —            | Form field name of a checkbox or radio tile. Not used by `button` and `switch`.                                                                                                |
| `value`       | string                                          | —            | Value a checkbox or radio tile submits while checked. Defaults to `"on"` outside a group. Required inside a group. Not used by `switch`.                                       |
| `required`    | boolean                                         | `false`      | A checkbox or radio tile must be checked. Not allowed inside a group. No effect on `button` and `switch`.                                                                      |
| `noValidate`  | boolean                                         | `false`      | Disables native and SGDS validation. No effect on `button` and `switch`.                                                                                                       |
| `hasFeedback` | boolean                                         | `false`      | Shows the invalid style on a checkbox or radio tile. The tile has no error text.                                                                                               |
| `ariaLabel`   | string                                          | —            | The accessible label of the tile's button. By default the tile is named by its title and description. Set it to name the tile differently, for example when it only has media. |

### `<sgds-tile-group>`

| Attribute         | Type                                            | Default    | Purpose                                                                                                                                                        |
| ----------------- | ----------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`         | `"button" \| "checkbox" \| "radio" \| "switch"` | `"button"` | Variant of every tile in the group. Tiles can't override it. Only `checkbox` and `radio` make the group a form control.                                        |
| `label`           | string                                          | `""`       | Group label, rendered above the tiles                                                                                                                          |
| `size`            | `"lg" \| "md"`                                  | `"lg"`     | Size of every tile in the group. Tiles can't override it.                                                                                                      |
| `stacked`         | `boolean`                                       | `false`    | Puts the tiles in a column, with the media of each beside its text. By default the tiles are in a row, with the media above the text. Tiles can't override it. |
| `hintText`        | string                                          | `""`       | Hint text, rendered below the label and always visible                                                                                                         |
| `name`            | string                                          | —          | Form field name. The group submits its `value` under this name.                                                                                                |
| `value`           | string                                          | `""`       | Radio group: the selected tile's value. Checkbox and switch group: checked values joined with `;`. Not used by a `button` group.                               |
| `required`        | boolean                                         | `false`    | Radio group needs a selection. Checkbox group needs at least one. No effect on `switch` and `button` groups.                                                   |
| `noValidate`      | boolean                                         | `false`    | Disables native and SGDS validation                                                                                                                            |
| `hasFeedback`     | boolean                                         | `false`    | Shows the error message below the tiles and the invalid style on the tiles                                                                                     |
| `invalidFeedback` | string                                          | `""`       | Error message. Falls back to the browser's message when empty.                                                                                                 |
| `disabled`        | boolean                                         | `false`    | Disables the group and its tiles                                                                                                                               |

## Slots

| Component           | Slot          | Purpose                                              |
| ------------------- | ------------- | ---------------------------------------------------- |
| `<sgds-tile>`       | `media`       | Icon, image or avatar                                |
| `<sgds-tile>`       | `title`       | Title                                                |
| `<sgds-tile>`       | _(default)_   | Description                                          |
| `<sgds-tile-group>` | _(default)_   | `<sgds-tile>` with `variant="checkbox"` or `"radio"` |
| `<sgds-tile-group>` | `invalidIcon` | Replaces the icon beside the error message           |

## Methods

| Component                          | Method                                 | Description                                                                                                               |
| ---------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `<sgds-tile>`                      | `click()`                              | Clicks the tile's button, as the native `click()` of a button does. A selection tile toggles. Does nothing when disabled. |
| `<sgds-tile>`                      | `focus(options?)` / `blur()`           | Moves focus to, or from, the tile                                                                                         |
| `<sgds-tile>`                      | `setInvalid(bool)`                     | Programmatically sets the invalid state                                                                                   |
| `<sgds-tile>`, `<sgds-tile-group>` | `checkValidity()` / `reportValidity()` | Constraint validation. `reportValidity()` also shows the invalid state.                                                   |
| `<sgds-tile-group>`                | `setInvalid(bool)`                     | Programmatically sets the invalid state                                                                                   |

## Events

| Component                          | Event          | Detail                                                                             | When                                                              |
| ---------------------------------- | -------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `<sgds-tile>`                      | `sgds-change`  | `{ checked: boolean, value: string }`, or `{ checked: boolean }` for a switch tile | The user changes the checked state of a standalone selection tile |
| `<sgds-tile>`                      | `sgds-focus`   | —                                                                                  | The tile gains focus                                              |
| `<sgds-tile>`                      | `sgds-blur`    | —                                                                                  | The tile loses focus                                              |
| `<sgds-tile>`, `<sgds-tile-group>` | `sgds-invalid` | —                                                                                  | The invalid state is set to true                                  |
| `<sgds-tile>`, `<sgds-tile-group>` | `sgds-valid`   | —                                                                                  | The invalid state is set to false                                 |
| `<sgds-tile-group>`                | `sgds-change`  | `{ value: string }`                                                                | The user selects or deselects a tile                              |

---

**For AI agents**:

1. A tile with no `variant` is an action tile and a native button: listen to `click`. There is no `sgds-click` event. A selection tile (`checkbox`, `radio`, `switch`) toggles: listen to `sgds-change`. Only `checkbox` and `radio` tiles are form controls. A `switch` tile is not, so it submits nothing and has no validation.
2. For a choice among several tiles, use `<sgds-tile-group>`. `required`, `hasFeedback`, `invalidFeedback`, `label` and `hintText` belong on the group. Never put `required` on a tile inside a group. Set `size` and `stacked` on the group, because a tile in a group ignores its own `size` and `orientation`.
3. Inside a group, set `variant` on the `<sgds-tile-group>` and not on the tiles, and give every tile a `value` (except in a `button` group). A group's tiles always share one variant.
4. `<sgds-tile-group>` `value` is one string for a radio group and a semicolon-separated string for checkbox and switch groups. On `sgds-change`, read `event.detail.value`.
5. Do not place links, buttons, inputs or any focusable element inside a tile. It breaks accessibility (`nested-interactive`).
6. `hasFeedback` is a boolean on both tile components. The tile only shows a red border. The error message exists only on `<sgds-tile-group>`.
7. `checked` on an action tile is only a style. Update it yourself, usually from `click`. It never changes by itself and never submits a value.
8. The `title` slot sits inside a button. Pass plain text or an inline element, and do not slot a heading or any block element.
9. For custom validation, add `noValidate` and `hasFeedback` to the group, then call `setInvalid(true/false)` and set `invalidFeedback` inside the `sgds-change` listener.
10. A radio tile outside a `<sgds-tile-group>` does not exclude other tiles. Always wrap radio tiles in a group.
