import { SgdsPopover } from "./sgds-popover";
import { register } from "../../utils/ce-registry";

register("sgds-popover", SgdsPopover);

declare global {
  interface HTMLElementTagNameMap {
    "sgds-popover": SgdsPopover;
  }
}
