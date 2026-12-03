import { SgdsStatusDot } from "./sgds-status-dot";

customElements.define("sgds-status-dot", SgdsStatusDot);

declare global {
  interface HTMLElementTagNameMap {
    "sgds-status-dot": SgdsStatusDot;
  }
}
