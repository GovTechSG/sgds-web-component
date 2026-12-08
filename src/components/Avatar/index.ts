import { SgdsAvatar } from "./sgds-avatar";
import { SgdsAvatarGroup } from "./sgds-avatar-group";
import { register } from "../../utils/ce-registry";

register("sgds-avatar", SgdsAvatar);
register("sgds-avatar-group", SgdsAvatarGroup);

declare global {
  interface HTMLElementTagNameMap {
    "sgds-avatar": SgdsAvatar;
    "sgds-avatar-group": SgdsAvatarGroup;
  }
}
