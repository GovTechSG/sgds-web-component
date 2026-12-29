import { html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { live } from "lit/directives/live.js";
import FormControlElement from "../../base/form-control-element";
import { SgdsFormValidatorMixin } from "../../utils/validatorMixin";
import { watch } from "../../utils/watch";
import controlStyles from "../../styles/form-text-control.css";
import feedbackStyles from "../../styles/feedback.css";
import inputStyles from "../Input/input.css";
import styles from "./otp-input.css";
import SgdsIcon from "../Icon/sgds-icon";
import type { SgdsFormControl } from "../../utils/formSubmitController";

/**
 * @summary Collects a two to six digit one-time code.
 *
 * @event sgds-input - Emitted when the code changes during input. Cancel to prevent automatic focus movement.
 * @event sgds-change - Emitted when the user commits a change.
 * @event sgds-focus - Emitted when focus enters the component.
 * @event sgds-blur - Emitted when focus leaves the component.
 * @event sgds-invalid - Emitted when the component's invalid state is set to true.
 * @event sgds-valid - Emitted when the component's invalid state is set to false.
 * @event sgds-complete - Emitted when all digit slots are filled.
 */
export class SgdsOtpInput extends SgdsFormValidatorMixin(FormControlElement) implements SgdsFormControl {
  /** @internal */
  static dependencies = { "sgds-icon": SgdsIcon };
  static styles = [...FormControlElement.styles, controlStyles, feedbackStyles, inputStyles, styles];

  /** Number of digits, clamped to the range 2–6. */
  @property({ type: Number, reflect: true }) length = 6;

  /** The code value. Leading zeros are preserved. */
  @property({ type: String, reflect: true }) value = "";

  /** Requires a complete code on submission. */
  @property({ type: Boolean, reflect: true }) required = false;

  /** Disables native and sgds validation. */
  @property({ type: Boolean, reflect: true }) noValidate = false;

  /** Feedback text for error state when validated. */
  @property({ type: String, reflect: true }) invalidFeedback = "";

  /** Allows invalidFeedback, invalid and valid styles to be visible with the input. */
  @property({ type: Boolean, reflect: true }) hasFeedback = false;

  /** @internal */
  @state() defaultValue = "";

  @state() private _isTouched = false;
  private _digits: string[] = [];
  private _lastValue = "";

  private get _count() {
    return Number.isFinite(this.length) ? Math.max(2, Math.min(6, Math.trunc(this.length))) : 6;
  }

  /**
   * OTP requires a custom _mixinResetFormControl as the digits array
   * needs to be reset alongside the value and hidden input.
   */
  private _mixinResetFormControl() {
    this.value = this.defaultValue;
    this._digits = this.value.split("");
    this._lastValue = this.value;
    this._updateHiddenInput("reset");
    this._mixinResetValidity(this.input);
  }

  connectedCallback() {
    super.connectedCallback();
    this.defaultValue = this.value;
    this.addEventListener("sgds-blur", () => {
      this._isTouched = true;
    });
  }

  protected willUpdate(changes: PropertyValues) {
    super.willUpdate(changes);
    if (this.value !== this._lastValue || changes.has("length")) {
      this.value = String(this.value ?? "")
        .replace(/\D/g, "")
        .slice(0, this._count);
      this._digits = this.value.split("");
      this._lastValue = this.value;
    }
  }

  @watch("value", { waitUntilFirstUpdate: true })
  async _handleValueChange() {
    // Sync hidden input value without dispatching a change event.
    // A dispatched "change" would trigger _mixinHandleChange which sets invalid,
    // but we only want to update ValidityState here (not the invalid prop).
    if (this.input) this.input.value = this.value;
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

  @watch("disabled", { waitUntilFirstUpdate: true })
  _handleDisabledChange() {
    this.setInvalid(false);
  }

  /**
   * Syncs the hidden validation input's value and fires a change event
   * so the mixin's InputValidationController picks up the new state.
   */
  private _updateHiddenInput(eventName = "change") {
    if (!this.input) return;
    this.input.value = this.value;
    this.input.dispatchEvent(new InputEvent(eventName));
  }

  /** Checks for validity. */
  public reportValidity(): boolean {
    return this._mixinReportValidity();
  }

  /** Checks for validity without displaying native error popup. */
  public checkValidity(): boolean {
    return this._mixinCheckValidity();
  }

  /** Returns the ValidityState object. */
  public get validity(): ValidityState {
    return this._mixinGetValidity();
  }

  /** Returns the validation message based on the ValidityState. */
  public get validationMessage(): string {
    return this._mixinGetValidationMessage();
  }

  /** Sets custom constraint validity. */
  public setValidity(flags?: ValidityStateFlags, message?: string, anchor?: HTMLElement): void {
    return this._mixinSetValidity(flags, message, anchor);
  }

  /** Focuses the first digit input. */
  public focus(options?: FocusOptions) {
    this.shadowRoot?.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)")[0]?.focus(options);
  }

  /** Removes focus from the active internal input. */
  public blur(): void {
    (this.shadowRoot?.activeElement as HTMLElement | null)?.blur();
  }

  private _handleFocus(event: FocusEvent) {
    if (this._containsFocusTarget(event.relatedTarget)) return;
    this.emit("sgds-focus");
  }

  private _handleBlur(event: FocusEvent) {
    if (this._containsFocusTarget(event.relatedTarget)) return;
    this.emit("sgds-blur", { cancelable: true });
  }

  private _containsFocusTarget(target: EventTarget | null): boolean {
    return target instanceof Node && (this.contains(target) || !!this.shadowRoot?.contains(target));
  }

  private async _setDigits(text: string, index: number) {
    if (this.disabled) return;
    const digits = text.replace(/\D/g, "");
    const start = digits.length >= this._count ? 0 : index;
    if (!digits) {
      this._digits[index] = "";
    } else {
      digits
        .slice(0, this._count - start)
        .split("")
        .forEach((digit, offset) => {
          this._digits[start + offset] = digit;
        });
    }
    const newIndex = start;
    this.value = this._digits.join("");
    this._lastValue = this.value;
    this.requestUpdate();
    const inputEvent = this.emit("sgds-input", { cancelable: true });
    await this.updateComplete;
    if (inputEvent.defaultPrevented) return;
    if (digits) this._focusDigit(Math.min(newIndex + digits.length, this._count - 1));
    if (this.value.length === this._count) {
      // Sync hidden input + validity before emitting so consumers can requestSubmit() without validation failing
      if (this.input) this.input.value = this.value;
      this._mixinSetFormValue();
      this._mixinValidate(this.input);
      this.emit("sgds-complete");
    }
  }

  private _focusDigit(index: number) {
    const inputs = this.shadowRoot?.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)");
    const input = inputs?.[index];
    input?.focus();
    input?.select();
  }

  private _handleKey(event: KeyboardEvent, index: number) {
    if (event.key === "Enter") {
      event.preventDefault();
      this.closest("form")?.requestSubmit();
      return;
    }
    const targets: Record<string, number> = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: this._count - 1
    };
    if (event.key in targets) {
      event.preventDefault();
      this._focusDigit(Math.max(0, Math.min(this._count - 1, targets[event.key])));
    } else if (event.key === "Backspace") {
      event.preventDefault();
      const target = this._digits[index] ? index : Math.max(0, index - 1);
      void this._setDigits("", target);
      this._focusDigit(target);
    }
  }

  private _handleBoxMouseDown(event: MouseEvent, index: number) {
    if (this.disabled || event.target !== event.currentTarget) return;
    event.preventDefault();
    this._focusDigit(index);
  }

  private _handleBoxClick(event: MouseEvent, index: number) {
    if (this.disabled || event.target !== event.currentTarget) return;
    this._focusDigit(index);
  }

  private _renderDigitInput(index: number) {
    return html`<div
      class="form-control-group ${classMap({
        disabled: this.disabled,
        "is-invalid": this.invalid,
        "otp-box": true
      })}"
      @mousedown=${(e: MouseEvent) => this._handleBoxMouseDown(e, index)}
      @click=${(e: MouseEvent) => this._handleBoxClick(e, index)}
    >
      <input
        class="form-control"
        type="text"
        inputmode="numeric"
        size="1"
        autocomplete=${index === 0 ? "one-time-code" : "off"}
        aria-label="${this.label || "Verification code"}, digit ${index + 1} of ${this._count}"
        ?disabled=${this.disabled}
        .value=${live(this._digits[index] || "")}
        @focus=${(e: FocusEvent) => (e.target as HTMLInputElement).select()}
        @keydown=${(e: KeyboardEvent) => this._handleKey(e, index)}
        @input=${(e: InputEvent) => {
          if (!e.isComposing) void this._setDigits((e.target as HTMLInputElement).value, index);
        }}
        @compositionend=${(e: CompositionEvent) => this._setDigits((e.target as HTMLInputElement).value, index)}
        @change=${() => this.emit("sgds-change", { cancelable: true })}
        @paste=${(e: ClipboardEvent) => {
          e.preventDefault();
          void this._setDigits(e.clipboardData?.getData("text") || "", index);
        }}
      />
    </div>`;
  }

  public render() {
    return html`<div
      class="form-control-container ${classMap({ disabled: this.disabled })}"
      @focusin=${this._handleFocus}
      @focusout=${this._handleBlur}
    >
      ${this.label
        ? html`<label
            class=${classMap({
              "form-label": true,
              required: this.required
            })}
            @click=${() => this.focus()}
            >${this.label}</label
          >`
        : nothing}
      ${this.hintText ? html`<div class="form-text">${this.hintText}</div>` : nothing}
      <input
        type="text"
        class="otp-validation-input"
        ?required=${this.required}
        pattern="\\d{${this._count}}"
        tabindex="-1"
        .value=${live(this.value)}
        @change=${(e: Event) => super._mixinHandleChange(e)}
      />
      <div class="otp-fields" role="group" aria-labelledby=${this._labelId}>
        ${Array.from({ length: this._count }, (_, index) => this._renderDigitInput(index))}
      </div>
      ${this.invalid && this.hasFeedback
        ? html`<div class="invalid-feedback-container">
            <sgds-icon name="exclamation-circle-fill" size="md"></sgds-icon>
            <div class="invalid-feedback" role="alert">
              ${this.invalidFeedback ? this.invalidFeedback : this.input?.validationMessage}
            </div>
          </div>`
        : nothing}
    </div>`;
  }
}
export default SgdsOtpInput;
