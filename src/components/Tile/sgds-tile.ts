import { html, nothing, PropertyValues } from "lit";
import { property, query } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";
import FormControlElement from "../../base/form-control-element";
import { defaultValue } from "../../utils/defaultvalue";
import { HasSlotController } from "../../utils/slot";
import { SgdsFormValidatorMixin } from "../../utils/validatorMixin";
import { watch } from "../../utils/watch";
import SgdsCheckbox from "../Checkbox/sgds-checkbox";
import SgdsRadio from "../Radio/sgds-radio";
import SgdsSwitch from "../Switch/sgds-switch";
import tileStyle from "./tile.css";

/**
 * @summary Tile is a card-like container that pairs media and text. It has two behaviours. As an action tile (`variant="none"`) it acts as a button and emits `sgds-click`. As a selection tile (`variant="checkbox"`, `"radio"` or `"switch"`) it shows a form element on the right, is a form control that takes part in form submission and validation, and emits `sgds-change`.
 *
 * @slot media - The media of the tile, e.g. an icon, image or avatar.
 * @slot title - The title of the tile.
 * @slot default - The description of the tile.
 *
 * @event sgds-click - Emitted when an enabled action tile (`variant="none"`) is clicked, or activated with Enter or Space. Not emitted while the tile is disabled.
 * @event sgds-change - Emitted when the user changes the checked state of a selection tile (`checkbox`, `radio` or `switch`).
 * @event sgds-focus - Emitted when the tile is in focus.
 * @event sgds-blur - Emitted when the tile is not in focus.
 * @event sgds-invalid - Emitted when the tile's invalid state is set to true.
 * @event sgds-valid - Emitted when the tile's invalid state is set to false.
 */
export class SgdsTile extends SgdsFormValidatorMixin(FormControlElement) {
  static styles = [...FormControlElement.styles, tileStyle];

  /**@internal */
  static dependencies = {
    "sgds-checkbox": SgdsCheckbox,
    "sgds-radio": SgdsRadio,
    "sgds-switch": SgdsSwitch
  };

  /** The behaviour of the tile. `none` is an action tile that acts as a button, renders no form element and does not take part in forms. `checkbox`, `radio` and `switch` are selection tiles that render that form element on the right. */
  @property({ type: String, reflect: true }) variant: "none" | "checkbox" | "radio" | "switch" = "none";

  /** The layout of the tile. `start` places the media on the left of the info; `top` places the media above the info. */
  @property({ type: String, reflect: true }) mediaPosition: "start" | "top" = "start";

  /** Draws the tile in its selected state, with a primary 2px border. For `checkbox`, `radio` and `switch` it also checks the form element. For `none` it only sets the style, and the consumer decides when, for example from `sgds-click`. */
  @property({ type: Boolean, reflect: true }) checked = false;

  /** Value submitted in FormData when the tile is checked. Defaults to `"on"` when not set, matching native checkbox behaviour. When unchecked, the key is absent from FormData. */
  @property({ type: String, reflect: true }) value: string;

  /** Makes the tile a required field, i.e. it must be checked. */
  @property({ type: Boolean, reflect: true }) required = false;

  /** Disables native and sgds validation for the tile. */
  @property({ type: Boolean, reflect: true }) noValidate = false;

  /** Allows the invalid style to be visible on the tile. The tile has no invalid text feedback */
  @property({ type: Boolean, reflect: true }) hasFeedback = false;

  /** @internal Gets or sets the default value used to reset this element. The initial value corresponds to the one originally specified in the HTML that created this element. */
  @defaultValue("checked")
  defaultChecked = false;

  /** @internal The focusable, interactive element of the tile */
  @query(".tile") private _tile: HTMLElement;

  /** @internal */
  private readonly hasSlotController = new HasSlotController(this, "media", "title");

  /** Whether the tile renders a form element, and so takes part in forms */
  private get _isFormVariant() {
    return this.variant !== "none";
  }

  /** @internal Sends the value only when checked and a form variant, defaulting to "on", as a native checkbox does. */
  _mixinSetFormValue() {
    super._mixinSetFormValue(this._isFormVariant && this.checked ? this.value ?? "on" : null);
  }

  /** @internal */
  @watch("disabled", { waitUntilFirstUpdate: true })
  _handleDisabledChange() {
    // Disabled form controls are always valid, so we need to recheck validity when the state changes
    this.setInvalid(false);
  }

  /** @internal */
  _mixinResetFormControl() {
    this.checked = this.defaultChecked;
    this.requestUpdate();
    this.updateComplete.then(() => this._mixinResetValidity(this.input));
  }

  /**
   * The inner control is only a view of the tile's state. Validation runs on the tile's own
   * hidden native input, which mirrors `checked`, `required` and `disabled`.
   */
  private _validate() {
    this._mixinSetFormValue();
    if (this._mixinShouldSkipSgdsValidation()) return;
    this._mixinValidate(this.input);
    this.invalid = !this.checkValidity();
  }

  protected updated(changed: PropertyValues<this>) {
    // the hidden input is rendered by now, so validity reflects the latest state
    if (!this.input) return;
    if (changed.has("checked") || changed.has("variant") || changed.has("value")) this._mixinSetFormValue();
    if (changed.has("checked") || changed.has("variant") || changed.has("required") || changed.has("disabled")) {
      if (!this._mixinShouldSkipSgdsValidation()) this._mixinValidate(this.input);
    }
  }

  /**
   * Whether a click came from interactive content inside the tile, such as a slotted link or button, which must keep its own behaviour.
   * Uses `tabIndex >= 0`, which the browser sets for natively focusable elements and for anything given a tabindex, so no list of tags is needed. Editable content reports -1, so it is checked separately.
   * Only nodes between the target and the tile are checked. The path continues into the tile's ancestors, which are not the tile's content.
   */
  private _isFromInteractiveContent(e: Event) {
    const path = e.composedPath();
    const insideTile = path.slice(0, path.indexOf(this._tile));
    return insideTile.some(
      node =>
        (node instanceof HTMLElement || node instanceof SVGElement) &&
        (node.tabIndex >= 0 || (node instanceof HTMLElement && node.isContentEditable))
    );
  }

  /** Sets the checked state as the user would. A radio can be checked but not unchecked by the user. */
  private _toggle() {
    const next = this.variant === "radio" ? true : !this.checked;
    if (next === this.checked) return;
    this.checked = next;
    // keep the hidden input in step synchronously so validation sees the new state
    (this.input as HTMLInputElement).checked = next;
    this._validate();
    this.emit("sgds-change", { detail: { checked: this.checked, value: this.value } });
  }

  private _handleTileClick(e: MouseEvent) {
    if (this.disabled || this._isFromInteractiveContent(e)) return;
    this._isFormVariant ? this._toggle() : this.emit("sgds-click");
  }

  private _handleTileKeyDown(e: KeyboardEvent) {
    if (this.disabled || e.target !== this._tile) return;
    const hasModifier = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    if (hasModifier) return;
    // Space and Enter activate every variant. Enter matches sgds-checkbox and sgds-switch, which also toggle on it.
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      this._isFormVariant ? this._toggle() : this.emit("sgds-click");
    }
  }

  /** @internal A disabled tile must not emit a native click to its consumers, even though its host still shows the not-allowed cursor */
  private _blockClickWhenDisabled = (e: Event) => {
    if (!this.disabled) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };

  connectedCallback(): void {
    super.connectedCallback();
    // capture phase, so it runs before the consumers' own click listeners on the host
    this.addEventListener("click", this._blockClickWhenDisabled, true);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("click", this._blockClickWhenDisabled, true);
  }

  private _handleFocus() {
    this.emit("sgds-focus");
  }

  private _handleBlur() {
    this.emit("sgds-blur");
  }

  /** Simulates a user click on the tile. A selection tile toggles and an action tile emits `sgds-click`. Does nothing when disabled. */
  public click() {
    this._tile?.click();
  }

  /** Sets focus on the tile. */
  public focus(options?: FocusOptions) {
    this._tile?.focus(options);
  }

  /** Removes focus from the tile. */
  public blur() {
    this._tile?.blur();
  }

  /**
   * Checks for validity. Under the hood, HTMLFormElement's reportValidity method calls this method to check for component's validity state
   * Note that the native error popup is prevented for SGDS form components by default. Instead the validation message shows up in the feedback container
   */
  public reportValidity(): boolean {
    return this._mixinReportValidity();
  }
  /**
   * Checks for validity without any native error popup message
   */
  public checkValidity(): boolean {
    return this._mixinCheckValidity();
  }
  /**
   * Returns the ValidityState object
   */
  public get validity(): ValidityState {
    return this._mixinGetValidity();
  }
  /**
   * Returns the validation message based on the ValidityState
   */
  public get validationMessage() {
    return this._mixinGetValidationMessage();
  }

  /**
   * The inner controls only display the tile's state. They are inert and hidden from assistive technology,
   * as the tile itself is the interactive element (role, focus, click and keyboard).
   */
  private _renderControl(displayFeedbackStyle: boolean) {
    switch (this.variant) {
      case "checkbox":
        return html`<sgds-checkbox
          inert
          aria-hidden="true"
          .checked=${this.checked}
          ?disabled=${this.disabled}
          .invalid=${displayFeedbackStyle && this.invalid}
          hasFeedback=${ifDefined(displayFeedbackStyle ? "style" : undefined)}
        ></sgds-checkbox>`;
      case "radio":
        return html`<sgds-radio
          inert
          aria-hidden="true"
          .checked=${this.checked}
          ?disabled=${this.disabled}
          .invalid=${displayFeedbackStyle && this.invalid}
        ></sgds-radio>`;
      case "switch":
        return html`<sgds-switch
          inert
          aria-hidden="true"
          size="sm"
          .checked=${this.checked}
          ?disabled=${this.disabled}
        ></sgds-switch>`;
      default:
        return nothing;
    }
  }

  render() {
    const displayFeedbackStyle = this.hasFeedback;
    const hasMedia = this.hasSlotController.test("media");
    const hasTitle = this.hasSlotController.test("title");
    const media = html`<div class=${classMap({ "tile-media": true, "has-media": hasMedia })}>
      <slot name="media"></slot>
    </div>`;
    const control = this._isFormVariant
      ? html`<div class="tile-control">${this._renderControl(displayFeedbackStyle)}</div>`
      : nothing;
    const info = html`<div class="tile-info">
      <h6 class="tile-title" ?hidden=${!hasTitle}><slot name="title"></slot></h6>
      <slot></slot>
    </div>`;

    return html`
      <div
        class=${classMap({
          tile: true,
          "media-top": this.mediaPosition === "top",
          "media-start": this.mediaPosition !== "top",
          "is-invalid": displayFeedbackStyle && this.invalid
        })}
        role=${this._isFormVariant ? this.variant : "button"}
        tabindex=${ifDefined(this.disabled ? undefined : "0")}
        aria-checked=${ifDefined(this._isFormVariant ? String(this.checked) : undefined)}
        aria-disabled=${ifDefined(this.disabled ? "true" : undefined)}
        aria-required=${ifDefined(this._isFormVariant && this.required ? "true" : undefined)}
        aria-invalid=${ifDefined(this._isFormVariant && this.invalid ? "true" : undefined)}
        @click=${this._handleTileClick}
        @keydown=${this._handleTileKeyDown}
        @focus=${this._handleFocus}
        @blur=${this._handleBlur}
      >
        ${this.mediaPosition === "top"
          ? html`<div class="tile-header">${media}${control}</div>
              ${info}`
          : html`${media}${info}${control}`}
      </div>
      <input
        type="checkbox"
        hidden
        aria-hidden="true"
        tabindex="-1"
        .checked=${this.checked}
        .disabled=${this.disabled}
        .required=${this.required && this._isFormVariant}
      />
    `;
  }
}

export default SgdsTile;
