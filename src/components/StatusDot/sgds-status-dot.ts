import { property } from "lit/decorators.js";
import { html, nothing } from "lit";
import { svg } from "lit/static-html.js";
import SgdsElement from "../../base/sgds-element";
import statusDotStyle from "./status-dot.css";

const ICON_INDICATORS: StatusDotIndicator[] = ["cross", "check", "add"];

/**
 * @summary Status dot is a small, circular indicator that conveys notifications or status information.
 */
export class SgdsStatusDot extends SgdsElement {
  static styles = [...SgdsElement.styles, statusDotStyle];

  /** The indicator of the status dot. */
  @property({ type: String, reflect: true }) indicator: StatusDotIndicator = "busy";

  private _renderIcon() {
    switch (this.indicator) {
      case "cross":
        return svg`
          <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.525 8.475L6 6L8.475 3.525M3.525 3.525L6 6L8.475 8.475" stroke="var(--status-dot-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `;
      case "check":
        return svg`
          <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 6.5L5 8.5L9 3.5" stroke="var(--status-dot-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `;
      case "add":
        return svg`
          <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 3V9M3 6H9" stroke="var(--status-dot-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `;
      default:
        return nothing;
    }
  }

  render() {
    if (ICON_INDICATORS.includes(this.indicator)) {
      return html` <div class="status-dot--icon" role="img" aria-label=${this.indicator}>${this._renderIcon()}</div> `;
    }

    return html`<div class="status-dot" role="img" aria-label=${this.indicator}></div>`;
  }
}

export type StatusDotIndicator = "busy" | "online" | "offline" | "away" | "cross" | "check" | "add";

export default SgdsStatusDot;
