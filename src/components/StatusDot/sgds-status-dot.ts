import { property } from "lit/decorators.js";
import { html } from "lit";
import SgdsElement from "../../base/sgds-element";
import SgdsIcon from "../Icon/sgds-icon";
import statusDotStyle from "./status-dot.css";

/**
 * @summary Status dot is a small, circular indicator that conveys notifications or status information.
 */
export class SgdsStatusDot extends SgdsElement {
  static styles = [...SgdsElement.styles, statusDotStyle];
  static dependencies = { "sgds-icon": SgdsIcon };

  /** The color tone of the status dot. */
  @property({ type: String, reflect: true }) tone: StatusDotTone = "accent";

  /** The icon name from the sgds-icon library. When set, renders an sgds-icon instead of the default dot. Use icon names ending with `-fill` (e.g. `xcircle-fill`, `check-circle-fill`) for best visual results. */
  @property({ type: String, reflect: true }) iconName: string | undefined;

  render() {
    if (this.iconName) {
      return html`<div class="status-dot" role="img" aria-label=${this.iconName}>
        <div class="status-dot--icon"><sgds-icon name=${this.iconName} size="sm"></sgds-icon></div>
      </div>`;
    }

    return html`<div class="status-dot" role="img" aria-label=${this.tone}>
      <div class="status-dot--no-icon"></div>
    </div>`;
  }
}

export type StatusDotTone = "danger" | "success" | "neutral" | "warning" | "accent";

export default SgdsStatusDot;
