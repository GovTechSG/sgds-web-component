import { SgdsStatusDot } from "./sgds-status-dot";
import { register } from "../../utils/ce-registry";

register("sgds-status-dot", SgdsStatusDot);

declare global {
  interface HTMLElementTagNameMap {
    "sgds-status-dot": SgdsStatusDot;
  }
}
