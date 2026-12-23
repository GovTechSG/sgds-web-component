import { html, nothing, PropertyValueMap } from "lit";
import { property, queryAssignedElements } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { ref } from "lit/directives/ref.js";
import { SelectElement } from "../../base/select-element";
import formTextControlStyles from "../../styles/form-text-control.css";
import { watch } from "../../utils/watch";
import SgdsIcon from "../Icon/sgds-icon";
import selectStyle from "./select.css";
import SgdsSelectOption from "./sgds-select-option";
import SgdsSpinner from "../Spinner/sgds-spinner";
/**
 * @summary Select is used to make one selection from a list through keyboard or mouse actions
 *
 * @event sgds-select - Emitted when an option is selected.
 * @event sgds-change - Emitted when the select value changes.
 * @event sgds-focus -  Emitted when user input is focused.
 * @event sgds-blur -  Emitted when user input is blurred.
 * @event sgds-invalid - Emitted when the select's invalid state is set to true.
 * @event sgds-valid - Emitted when the select's invalid state is set to false.
 *
 * @slot default - slot for sgds-select-option passed into select's menu
 */
export class SgdsSelect extends SelectElement {
  static styles = [...SelectElement.styles, formTextControlStyles, selectStyle];
  static childName = "sgds-select-option";
  /** @internal */
  static dependencies = {
    "sgds-icon": SgdsIcon,
    "sgds-spinner": SgdsSpinner,
    [SgdsSelect.childName]: SgdsSelectOption
  };
  /** Disables native and sgds validation for the select. */
  @property({ type: Boolean, reflect: true }) noValidate = false;

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("sgds-hide", async () => {
      const sgdsInput = await this._input;
      sgdsInput.focus({ preventScroll: true });
    });
  }
  @queryAssignedElements({ flatten: true, selector: "sgds-select-option" })
  protected options: SgdsSelectOption[];

  async firstUpdated(changedProperties: PropertyValueMap<this>) {
    super.firstUpdated(changedProperties);
    this._updateDisplayValue();
    this.input = await this._input;
    this._mixinValidate(this.input);
    if (this.menuIsOpen) {
      await this.updateFloatingPosition();
    }
  }

  private async _handleSlotChange(e: Event) {
    const assignedElements = (e.target as HTMLSlotElement).assignedElements({ flatten: true });

    assignedElements.forEach(el =>
      el.addEventListener("click", (e: Event) => {
        const option = e.target as SgdsSelectOption;
        if (option.disabled) return;
        this._handleItemSelected(e);
      })
    );
    assignedElements.forEach(el =>
      el.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter") {
          this._handleItemSelected(e);
        }
      })
    );
    // Propagate size to options
    assignedElements.forEach(el => {
      if ("size" in el) (el as SgdsSelectOption).size = this.size;
    });
    this.menuList = await this._getMenuListFromOptions(assignedElements);
    // If value was set before options slotted (e.g. React sets value prop
    // before children mount), sync the display now that options are available.
    if (this.value) {
      this._updateDisplayValue();
      this._setActiveToOption();
    }
    this.input = await this._input;
    this._mixinValidate(this.input);
  }
  private _updateDisplayValue() {
    if (this.value && this.menuList.length > 0) {
      const initialSelectedItem = this.menuList.filter(({ value }) => value === this.value);
      if (initialSelectedItem.length === 0) return;
      this.displayValue = initialSelectedItem[0].label;

      this._setActiveToOption();
    }
  }
  private _setActiveToOption() {
    const activeIndex = this.menuList.findIndex(item => item.value?.toString() === this.value);
    this.options.forEach((option, index) => {
      option.active = index === activeIndex;
    });
  }

  @watch("value", { waitUntilFirstUpdate: true })
  async _handleValueChange() {
    // Guard: if options haven't slotted yet, menuList is empty.
    // _handleSlotChange will sync the display once options are available.
    if (this.menuList.length === 0) return;

    this._setActiveToOption();
    // Sync the display before awaiting the input, so that validation below runs against the new value
    if (this.value) {
      this._updateDisplayValue();
    } else {
      this.displayValue = this.menuList.find(({ value }) => value === "")?.label ?? "";
    }

    // when value change, always emit a change event
    this.emit("sgds-change");

    if (this.value) {
      this.emit("sgds-select");
    }
    const sgdsInput = await this._input;
    this._mixinSetFormValue();
    this._mixinValidate(sgdsInput);

    if (!this._isTouched && this.value === "") return;
    if (this._mixinShouldSkipSgdsValidation()) return;

    this.invalid = !this._mixinReportValidity();
  }

  protected async _handleItemSelected(e: Event) {
    const itemEl = e.target as SgdsSelectOption;
    const itemLabel = itemEl.textContent?.trim() ?? "";
    const itemValueAttr = itemEl.getAttribute("value") ?? itemLabel;
    const foundItem = {
      label: itemLabel,
      value: itemValueAttr
    };
    this.value = foundItem.value.toString();
    this.displayValue = foundItem.label;
    this.hideMenu();
  }

  protected _handleFocus() {
    this.emit("sgds-focus");
  }

  protected async _handleInputBlur(e: Event) {
    e.preventDefault();
    this.emit("sgds-blur");
  }

  /** For form reset  */
  protected async _mixinResetFormControl() {
    this.value = this.defaultValue;
    const initialItem = this.menuList.filter(({ value }) => value === this.value);
    if (initialItem.length <= 0) {
      this.displayValue = "";
    } else {
      this.displayValue = initialItem[0].label;
    }
    this._mixinResetValidity(await this._input);
  }
  private _blockInputKeydown = (e: KeyboardEvent) => {
    if (e.key !== "Tab") {
      e.preventDefault();
    }
  };
  /** Applicable for menuList prop only */
  protected _renderMenu() {
    const menu = this.menuList.map(item => {
      const isActive = item.value === this.value;
      return html`
        <sgds-select-option
          ?active=${isActive}
          value=${item.value}
          ?disabled=${item.disabled}
          @click=${item.disabled ? null : this._handleItemSelected}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === "Enter") {
              this._handleItemSelected(e);
            }
          }}
        >
          ${item.label}
        </sgds-select-option>
      `;
    });
    return this.menuList.length === 0 ? this._renderEmptyMenu() : menu;
  }
  protected _renderInput() {
    const wantFeedbackStyle = this.hasFeedback;
    return html`
      <div
        ${ref(this.myDropdown)}
        class="form-control-group ${classMap({
          disabled: this.disabled,
          readonly: this.readonly,
          "is-invalid": this.invalid && wantFeedbackStyle
        })}"
        @click=${this._handleClick}
      >
        <input
          class="form-control"
          type="text"
          id=${this._controlId}
          name=${ifDefined(this.name)}
          placeholder=${ifDefined(this.placeholder)}
          aria-invalid=${this.invalid ? "true" : "false"}
          ?autofocus=${this.autofocus}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          .value=${this.displayValue}
          @blur=${this._handleInputBlur}
          @focus=${this._handleFocus}
          aria-describedby=${ifDefined(this.invalid && this.hasFeedback ? `${this._controlId}-invalid` : undefined)}
          aria-labelledby="${this._labelId} ${this._controlId}Help ${this.invalid && this.hasFeedback
            ? `${this._controlId}-invalid`
            : ""}"
          @keydown=${this._blockInputKeydown}
        />
        <sgds-icon name="chevron-down" size=${this.size === "md" ? "sm" : "md"}></sgds-icon>
      </div>
    `;
  }

  render() {
    return html`
      <div
        class=${classMap({
          disabled: this.disabled,
          select: true,
          "form-control-container": true,
          "m-width-160": true
        })}
      >
        ${this._renderLabel()}
        <!-- The input -->
        ${this._renderInput()} ${this._renderFeedback()}
        <div
          id=${this.dropdownMenuId}
          class="dropdown-menu"
          tabindex="-1"
          role="menu"
          aria-label=${this.label || "Options"}
          ${ref(this.menuRef)}
        >
          <slot id="default" class=${classMap({ "is-loading": this.loading })} @slotchange=${this._handleSlotChange}
            >${this._renderMenu()}</slot
          >
          ${this.loading ? this._renderLoadingMenu() : nothing}
        </div>
      </div>
    `;
  }
}

export default SgdsSelect;
