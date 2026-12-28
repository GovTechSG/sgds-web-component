import { html, nothing, PropertyValueMap } from "lit";
import { property, queryAssignedElements, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { live } from "lit/directives/live.js";
import FormControlElement from "../../base/form-control-element";
import { defaultValue } from "../../utils/defaultvalue";
import { SgdsFormValidatorMixin } from "../../utils/validatorMixin";
import { watch } from "../../utils/watch";
import SgdsIcon from "../Icon/sgds-icon";
import type SgdsTile from "./sgds-tile";
import tileGroupStyles from "./tile-group.css";
import type { ISgdsTileGroupChangeEventDetail } from "./types";
export type { ISgdsTileGroupChangeEventDetail };

/**
 * @summary TileGroup groups `sgds-tile` so they function as a single form control, with a label, hint text, validation and an error message.
 * The `variant` of the group is applied to every tile, so the variants are never mixed. A `radio` group is single select, a `checkbox` group is multi select.
 * A `switch` group is multi select but is not a form control, and a `button` group holds action tiles. `size` and `orientation` are applied to every tile too.
 *
 * @slot default - Pass in `sgds-tile`. The group sets the `variant`, `size` and `mediaPosition` of each tile. Every tile needs a `value`, except in a `button` group.
 * @slot invalidIcon - The slot for invalid icon
 *
 * @event sgds-change - Emitted when the user changes the value of the tile group, by selecting or deselecting a tile.
 * @eventDetail {ISgdsTileGroupChangeEventDetail} sgds-change
 * @event sgds-invalid - Emitted when the tile group's invalid state is set to true.
 * @event sgds-valid - Emitted when the tile group's invalid state is set to false.
 */
export class SgdsTileGroup extends SgdsFormValidatorMixin(FormControlElement) {
  static styles = [...FormControlElement.styles, tileGroupStyles];

  /**@internal */
  static dependencies = {
    "sgds-icon": SgdsIcon
  };

  /** The value of the tile group. A radio tile group holds the value of the selected tile. A checkbox tile group consolidates the values of its checked tiles into a single string with semi-colon delimiter. */
  @property({ type: String, reflect: true }) value = "";

  /** Feedback text for error state when validated */
  @property({ type: String, reflect: true }) invalidFeedback = "";

  /** Allows invalidFeedback and the invalid style of the tiles to be visible. It overrides the value of hasFeedback on the tiles with its own value. */
  @property({ type: Boolean, reflect: true }) hasFeedback = false;

  /** Makes the tile group a required field. A radio tile group needs a selected tile and a checkbox tile group needs at least one checked tile. */
  @property({ type: Boolean, reflect: true }) required = false;

  /** Disables native and sgds validation for the tile group. */
  @property({ type: Boolean, reflect: true }) noValidate = false;

  /** The variant of every tile in the group, so the tiles of a group are never mixed. It can't be changed on a tile. `radio` is single select. `checkbox` is multi select. `switch` is multi select too, but like `sgds-switch` it is not a form control: the group submits nothing and has no validation. `button` groups action tiles, which are native buttons that emit `click`, and the group has no value. */
  @property({ type: String, reflect: true }) variant: "button" | "checkbox" | "radio" | "switch" = "checkbox";

  /** The size of the tiles in the group. It is applied to every tile and can't be changed on a tile. */
  @property({ type: String, reflect: true }) size: "lg" | "md" = "lg";

  /** The layout of the group. `vertical` stacks the tiles and places the media of each tile at its start. `horizontal` places the tiles in a row and the media of each tile on top. It is applied to every tile and can't be changed on a tile. */
  @property({ type: String, reflect: true }) orientation: "vertical" | "horizontal" = "vertical";

  /** @internal */
  @defaultValue()
  defaultValue = "";

  @state() private _isTouched = false;

  /** @internal Tiles that were disabled by the group, so that only those are enabled again with the group */
  private _tilesDisabledByGroup = new WeakSet<SgdsTile>();

  /** @internal Whether the value was initialised from the checked tiles in the first slotchange */
  private _hasInitialisedValue = false;

  @queryAssignedElements()
  private _slottedElements: Array<Element>;

  /** The slotted tiles, other slotted elements are ignored. */
  private get _tiles(): SgdsTile[] {
    return this._slottedElements.filter(el => "variant" in el) as SgdsTile[];
  }

  /** Whether the group is a form control. Only checkbox and radio tiles take part in forms and validation. */
  private get _isFormVariant() {
    return this.variant === "checkbox" || this.variant === "radio";
  }

  /** Whether the group tracks a value. Action tiles have no selection. */
  private get _hasSelection() {
    return this.variant !== "button";
  }

  private get _selectedValues(): string[] {
    if (!this.value) return [];
    return this.variant === "radio" ? [this.value] : this.value.split(";");
  }

  /** @internal Sends the value only for checkbox and radio tiles. */
  _mixinSetFormValue() {
    super._mixinSetFormValue(this._isFormVariant ? this.value : null);
  }

  connectedCallback() {
    super.connectedCallback();
    this.defaultValue = this.value;
  }

  firstUpdated(changedProperties: PropertyValueMap<this>) {
    super.firstUpdated(changedProperties);
    if (this.value) {
      this._updateInputValue();
    }
  }

  /** Applies the group's settings to the tiles. */
  private _handleSlotChange() {
    this._tiles.forEach(tile => {
      if (tile.required) {
        console.error("Tiles in a tile group cannot have the required prop. Set required on the tile group instead.");
        tile.required = false;
      }
      tile.groupControlled = true;
      tile.hasFeedback = this.hasFeedback;
    });

    // Initialise from the checked tiles when the group has no value of its own
    if (!this._hasInitialisedValue) {
      this._hasInitialisedValue = true;
      if (!this.value && this._hasSelection) {
        const checked = this._tiles.filter(tile => tile.checked && tile.value);
        const picked = this.variant === "radio" ? checked.slice(0, 1) : checked;
        this.value = this.defaultValue = picked.map(tile => tile.value).join(";");
      }
    }

    this._applyLayout();
    this._syncTiles();
    this._disabledChildTiles();
    this._updateInvalid();
  }

  /** Applies the layout once per update, however many of these change together. The first one is applied on slotchange. */
  willUpdate(changedProperties: PropertyValueMap<this>) {
    super.willUpdate(changedProperties);
    if (
      this.hasUpdated &&
      (changedProperties.has("variant") || changedProperties.has("size") || changedProperties.has("orientation"))
    ) {
      this._applyLayout();
    }
  }

  /** Sets the `variant`, `size` and `mediaPosition` of the tiles from the group. The tile ignores changes to them by the user. */
  private _applyLayout() {
    const mediaPosition = this.orientation === "horizontal" ? "top" : "start";
    this._tiles.forEach(tile => (tile.groupLayout = { variant: this.variant, size: this.size, mediaPosition }));
  }

  @watch("variant", { waitUntilFirstUpdate: true })
  _handleVariantChange() {
    // a radio group holds a single value, a switch or checkbox group keeps all of them
    if (this.variant === "radio" && this.value.includes(";")) this.value = this.value.split(";")[0];
    if (this.variant === "button") this.value = "";
    this._syncTiles();
    this._mixinSetFormValue();
    this.updateComplete.then(() => {
      if (!this._mixinShouldSkipSgdsValidation()) this._mixinValidate(this.input);
    });
  }

  /** Makes the tiles reflect the value of the group */
  private _syncTiles() {
    // action tiles have no selection, so `checked` stays what the consumer set
    if (this._hasSelection) {
      const selected = this._selectedValues;
      this._tiles.forEach(tile => (tile.checked = selected.includes(tile.value)));
    }
    this._updateTabStops();
  }

  /**
   * A radio tile group has a single tab stop, the selected tile or the first enabled tile when none is selected,
   * as native radios and sgds-radio-group do. The arrow keys move between the tiles. A checkbox tile group keeps every tile in the tab order.
   */
  private _updateTabStops() {
    const tiles = this._tiles;
    if (this.variant !== "radio") {
      tiles.forEach(tile => (tile.tabbable = true));
      return;
    }
    const stop = tiles.find(tile => tile.checked && !tile.disabled) ?? tiles.find(tile => !tile.disabled);
    tiles.forEach(tile => (tile.tabbable = tile === stop));
  }

  private _disabledChildTiles() {
    this._tiles.forEach(tile => {
      if (this.disabled) {
        if (!tile.disabled) this._tilesDisabledByGroup.add(tile);
        tile.disabled = true;
      } else if (this._tilesDisabledByGroup.has(tile)) {
        this._tilesDisabledByGroup.delete(tile);
        tile.disabled = false;
      }
    });
    this._updateTabStops();
  }

  /**
   * The tile emits its own sgds-change with its checked state, which is stopped here.
   * The group emits its own sgds-change with the value of the group instead.
   */
  private _handleTileChange(e: CustomEvent) {
    const tile = e.target as SgdsTile;
    if (!this._tiles.includes(tile)) return;
    e.stopPropagation();

    if (this.variant === "radio") {
      this.value = tile.value;
    } else {
      const values = this._selectedValues.filter(v => v !== tile.value);
      if (tile.checked) values.push(tile.value);
      this.value = values.join(";");
    }
    // sync the tiles and the validation input before emitting, so that consumers read up to date state
    this._syncTiles();
    this._updateInputValue();
    this.emit<ISgdsTileGroupChangeEventDetail>("sgds-change", { detail: { value: this.value } });
    // a consumer listener may have set the invalid state during the event, keep the tiles in step with it
    this._updateInvalid();
  }

  private _handleKeyDown(e: KeyboardEvent) {
    if (this.variant !== "radio" || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      return;
    }
    const tiles = this._tiles.filter(tile => !tile.disabled);
    const index = tiles.indexOf(e.target as SgdsTile);
    if (index === -1) return;

    const step = ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 1;
    const next = tiles[(index + step + tiles.length) % tiles.length];
    // preventDefault stops the page from scrolling
    e.preventDefault();
    // click() selects the tile as the user would, which emits sgds-change that the group handles
    next.click();
    next.focus();
  }

  /** The group is touched when focus leaves it, not when it moves from one tile to another */
  private _handleFocusOut(e: FocusEvent) {
    if (!e.relatedTarget || !this.contains(e.relatedTarget as Node)) {
      this._isTouched = true;
    }
  }

  @watch("value", { waitUntilFirstUpdate: true })
  async _handleValueChange() {
    this._syncTiles();
    this._mixinSetFormValue();
    await this.updateComplete;
    if (this._mixinShouldSkipSgdsValidation()) return;
    this._mixinValidate(this.input);
  }

  @watch("_isTouched", { waitUntilFirstUpdate: true })
  _handleIsTouched() {
    if (this._mixinShouldSkipSgdsValidation()) return;
    if (this._isTouched) {
      this.invalid = !this.input.checkValidity();
    }
  }

  @watch("invalid", { waitUntilFirstUpdate: true })
  _updateInvalid() {
    this._tiles.forEach(tile => (tile.invalid = this.invalid));
  }

  @watch("hasFeedback", { waitUntilFirstUpdate: true })
  _handleHasFeedbackChange() {
    this._tiles.forEach(tile => (tile.hasFeedback = this.hasFeedback));
  }

  @watch("disabled", { waitUntilFirstUpdate: true })
  _handleDisabledChange() {
    // Disabled form controls are always valid, so we need to recheck validity when the state changes
    this.setInvalid(false);
    this._disabledChildTiles();
  }

  /**
   * Checks for validity. Under the hood, HTMLFormElement's reportValidity method calls this method to check for component's validity state
   * Note that the native error popup is prevented for SGDS form components by default. Instead the validation message shows up in the feedback container below the tiles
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
   * The tile group requires a custom _mixinResetFormControl as the update of input value
   * requires to fire a reset event manually
   * */
  private _mixinResetFormControl() {
    this._isTouched = false;
    this.value = this.input.value = this.defaultValue;
    this._updateInputValue("reset");
    this._mixinResetValidity(this.input);
  }

  /**
   * when input value is set programatically, need to manually dispatch a change event
   * In order to prevent race conditions and ensure sequence of events, set input's value here instead of binding to value prop of input
   */
  private _updateInputValue(eventName = "change") {
    this.input.value = this.value;
    this.input.dispatchEvent(new InputEvent(eventName));
  }

  protected _renderHintText() {
    return this.hintText ? html`<div class="form-text" id="${this._controlId}Help">${this.hintText}</div>` : nothing;
  }

  render() {
    const isRadio = this.variant === "radio";
    const isRequired = this.required && this._isFormVariant;
    const showFeedback = this.invalid && this.hasFeedback;
    const feedbackId = `${this._controlId}Feedback`;
    const describedBy = showFeedback ? feedbackId : this.hintText ? `${this._controlId}Help` : undefined;

    return html`
      <fieldset
        role=${ifDefined(isRadio ? "radiogroup" : undefined)}
        aria-labelledby=${ifDefined(this.label ? this._labelId : undefined)}
        aria-describedby=${ifDefined(describedBy)}
        aria-required=${ifDefined(isRadio && isRequired ? "true" : undefined)}
        aria-invalid=${ifDefined(isRadio && this.invalid ? "true" : undefined)}
        @focusout=${this._handleFocusOut}
      >
        ${this.label || this.hintText
          ? html`<div class="label-hint-container">
              ${this.label
                ? html`<label id=${this._labelId} class=${classMap({ "form-label": true, required: isRequired })}>
                    ${this.label}
                  </label>`
                : nothing}
              ${this._renderHintText()}
            </div>`
          : nothing}
        <slot
          class="tile-container"
          @slotchange=${this._handleSlotChange}
          @sgds-change=${this._handleTileChange}
          @keydown=${this._handleKeyDown}
        ></slot>
        <input
          type="text"
          class="tile-group-validation-input"
          ?required=${isRequired}
          tabindex="-1"
          @change=${(e: Event) => this._mixinHandleChange(e)}
          .value=${live(this.value)}
        />
        ${showFeedback
          ? html`
              <div class="invalid-feedback-container">
                <slot name="invalidIcon">
                  <sgds-icon name="exclamation-circle-fill" size=${this.size === "md" ? "sm" : "md"}></sgds-icon>
                </slot>
                <div id=${feedbackId} class="invalid-feedback">
                  ${this.invalidFeedback ? this.invalidFeedback : this.input.validationMessage}
                </div>
              </div>
            `
          : nothing}
      </fieldset>
    `;
  }
}

export default SgdsTileGroup;
