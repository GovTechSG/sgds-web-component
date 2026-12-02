import { SgdsAvatar } from "./sgds-avatar";
import { SgdsAvatarGroup } from "./sgds-avatar-group";

customElements.define("sgds-avatar", SgdsAvatar);
customElements.define("sgds-avatar-group", SgdsAvatarGroup);

declare global {
  interface HTMLElementTagNameMap {
    "sgds-avatar": SgdsAvatar;
    "sgds-avatar-group": SgdsAvatarGroup;
  }
}
