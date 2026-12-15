import { html, PropertyValueMap } from "lit";
import { property } from "lit/decorators.js";
import SgdsElement from "../../base/sgds-element";
import SgdsIcon from "../Icon/sgds-icon";
import closeButtonStyles from "./close-button.css";
/**
 * @summary Close button for closing actions. Used in Modal, Drawer, Alert and Toast.
 *
 */
export class SgdsCloseButton extends SgdsElement {
  static styles = [...SgdsElement.styles, closeButtonStyles];
  /** @internal */
  static dependencies = {
    "sgds-icon": SgdsIcon
  };

  /** Specifies a large or small button */
  @property({ type: String, reflect: true }) size: "sm" | "md" = "md";
  /** The tone of the close button */
  @property({ type: String, reflect: true }) tone: "default" | "fixed-dark" | "fixed-light" = "default";
  /** Disables the close button, preventing click events */
  @property({ type: Boolean, reflect: true }) disabled = false;

  private _handleClick(e: Event) {
    if (this.disabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    this.removeEventListener("click", this._clickHandler);
    this.addEventListener("click", this._clickHandler);
  }

  private _clickHandler = () => {
    return;
  };

  firstUpdated(changedProperties: PropertyValueMap<this>) {
    super.firstUpdated(changedProperties);
  }
  render() {
    return html`
      <button class="btn-close" aria-label="Close button" ?disabled=${this.disabled} @click=${this._handleClick}>
        <sgds-icon name="cross" size="sm"></sgds-icon>
      </button>
    `;
  }
}

export default SgdsCloseButton;
