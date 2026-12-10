# SGDS OTP Input Component Skill

`<sgds-otp-input>` collects a two to six digit one-time code via individual digit boxes. It extends `SgdsFormValidatorMixin(FormControlElement)` and uses a hidden `<input>` as its validation anchor, following the same pattern as `<sgds-radio-group>`.

No CSS styling modifications — custom properties and CSS parts are not exposed on this component.

## Usage Guideline

### When to use

- When collecting a numeric one-time password, verification code, or PIN from the user.
- When each digit should be visually separated into its own box for clarity.
- When the code length is between 2 and 6 digits.

### When NOT to use

- When the code has a fixed prefix or is alphanumeric (e.g. `G-123456`, `AB12CD`) -> use `<sgds-input prefix="G-">` instead. Most prefixed OTP codes are alphanumeric and better suited to a single text field.
- When the code length exceeds 6 digits -> use `<sgds-input>`.
- For general numeric input -> use `<sgds-input type="number">` or `<sgds-quantity-toggle>`.

## Behaviour

- Renders individual digit boxes (default 6, configurable 4-8 via `length`).
- Typing a digit automatically advances focus to the next box.
- Backspace clears the current digit; if empty, moves focus to the previous box.
- Arrow keys navigate between boxes. Home/End jump to first/last box.
- Pasting a code fills all boxes at once, stripping non-digit characters.
- Enter submits the parent form.
- `sgds-complete` fires when all digit slots are filled — use it to auto-submit the form.
- `sgds-focus` and `sgds-blur` fire only at the component boundary, not between individual digit boxes.
- Validation uses a hidden `<input>` with `required` and `pattern` attributes. Validation feedback shows only when `hasFeedback` is set.
- Supported states: default, hover, focus, disabled, and error (validation failure).
- Form reset clears the value and invalid state.
- Disabled state excludes the value from FormData.

## Advanced Considerations

- **SMS autofill**: The first digit input has `autocomplete="one-time-code"` for browser autofill support.
- **Form integration**: Uses `SgdsFormValidatorMixin` with a hidden input as validation anchor. The combined code is submitted as a single FormData entry under the `name` attribute.
- **Custom validation**: Set `noValidate` to disable built-in validation. Use `setInvalid()` and `invalidFeedback` for server-side or custom error states. Use `setValidity()` for custom constraint validation.
- **Size**: Supports `size="lg"` (default) and `size="md"`. Box dimensions are determined by standard form padding tokens, not fixed widths.
- **Accessibility**: Each digit input has an aria-label indicating its position (e.g., "Verification code, digit 1 of 6").

## Edge Cases

- **Partial input**: An incomplete code triggers `patternMismatch` on the hidden input when `required` is set.
- **Non-digit paste**: Non-digit characters are stripped automatically; only digits are accepted.
- **Length clamping**: Values below 2 are clamped to 2; values above 6 are clamped to 6.
- **Leading zeros**: Preserved in the value string (e.g., "012345").
- **Cancelling input**: Listening to `sgds-input` and calling `preventDefault()` retains the value but prevents automatic focus movement.

## Quick Decision Guide

**Collecting a numeric OTP code?** -> Use `<sgds-otp-input>`

**Code has letters or a prefix?** -> Use `<sgds-input>` with `prefix` prop instead

**Need validation feedback?** -> Set `hasFeedback` and optionally `invalidFeedback`

**Custom server-side validation?** -> Set `noValidate`, then use `setInvalid()` and `invalidFeedback`

**Auto-submit when code is complete?** -> Listen for `sgds-complete` and call `form.requestSubmit()`

**Need a compact layout?** -> Set `size="md"`

```html
<!-- Basic OTP input -->
<sgds-otp-input
  label="Verification code"
  name="otp"
  required
  hasFeedback
></sgds-otp-input>

<!-- With hint text and custom length -->
<sgds-otp-input
  label="Verification code"
  hintText="Enter the 4-digit code sent to your phone"
  name="otp"
  length="4"
  required
  hasFeedback
></sgds-otp-input>

<!-- Custom validation -->
<sgds-otp-input
  label="Verification code"
  name="otp"
  noValidate
  hasFeedback
  id="my-otp"
></sgds-otp-input>
<script>
  const otp = document.getElementById("my-otp");
  otp.addEventListener("sgds-change", () => {
    if (otp.value !== "123456") {
      otp.invalidFeedback = "The code is incorrect or has expired.";
      otp.setInvalid(true);
    } else {
      otp.setInvalid(false);
    }
  });
</script>

<!-- Auto-submit on complete -->
<form id="otp-form">
  <sgds-otp-input
    id="otp-auto"
    label="Verification code"
    name="otp"
    required
    hasFeedback
  ></sgds-otp-input>
  <sgds-button type="submit">Verify</sgds-button>
</form>
<script>
  document.getElementById("otp-auto").addEventListener("sgds-complete", () => {
    document.getElementById("otp-form").requestSubmit();
  });
</script>

<!-- Inside a form -->
<form>
  <sgds-otp-input
    label="Verification code"
    name="otp"
    required
    hasFeedback
  ></sgds-otp-input>
  <sgds-button type="submit">Verify</sgds-button>
  <sgds-button type="reset" variant="outline">Reset</sgds-button>
</form>
```

## API Summary

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `""` | The input's label |
| `hintText` | `string` | `""` | Helper text below the label |
| `name` | `string` | — | Form field name |
| `value` | `string` | `""` | The code value (leading zeros preserved) |
| `length` | `number` | `6` | Number of digits (clamped 2-6) |
| `required` | `boolean` | `false` | Requires a complete code on submission |
| `disabled` | `boolean` | `false` | Disables the input |
| `invalid` | `boolean` | `false` | Displays the error state |
| `hasFeedback` | `boolean` | `false` | Shows validation feedback UI |
| `invalidFeedback` | `string` | `""` | Custom error message |
| `noValidate` | `boolean` | `false` | Disables built-in validation |
| `size` | `"lg" \| "md"` | `"lg"` | Form control size |

| Method | Description |
|---|---|
| `checkValidity()` | Returns validity without displaying errors |
| `reportValidity()` | Returns validity and displays feedback |
| `setValidity(flags, message, anchor)` | Sets custom constraint validity |
| `setInvalid(bool)` | Programmatically sets the invalid state |
| `focus(options?)` | Focuses the first digit input |
| `blur()` | Removes focus |

| Event | Description |
|---|---|
| `sgds-input` | Emitted on typing (cancelable — prevents auto-focus-move) |
| `sgds-complete` | Emitted when all digit slots are filled |
| `sgds-change` | Emitted on commit |
| `sgds-focus` | Emitted when focus enters the component |
| `sgds-blur` | Emitted when focus leaves the component |
| `sgds-invalid` | Emitted when invalid state is set to true |
| `sgds-valid` | Emitted when invalid state is set to false |
