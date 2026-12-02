import SgdsElement from "../../base/sgds-element";
import { html } from "lit";
import { property, state } from "lit/decorators.js";
import { watch } from "../../utils/watch";
import { SgdsAvatar } from "./sgds-avatar";
import type { AvatarSize } from "./sgds-avatar";
import avatarGroupStyle from "./avatar-group.css";

const MAX_VISIBLE = 5;

/**
 * @summary Groups multiple avatars with overlapping layout. Displays up to 5 avatars and shows a +N overflow counter for the rest.
 *
 * @slot default - The sgds-avatar elements to display in the group.
 */
export class SgdsAvatarGroup extends SgdsElement {
  static dependencies = {
    "sgds-avatar": SgdsAvatar
  };

  static styles = [...SgdsElement.styles, avatarGroupStyle];

  /** Forwards the outlined style to all child avatars. */
  @property({ type: Boolean, reflect: true }) outlined = false;

  /** @internal */
  @state() _overflowCount = 0;

  /** @internal */
  @state() _childSize: AvatarSize = "md";

  private _handleSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    const children = slot
      .assignedElements({ flatten: true })
      .filter((el): el is SgdsAvatar => el.tagName.toLowerCase() === "sgds-avatar");

    this._processChildren(children);
  }

  private _processChildren(children: SgdsAvatar[]) {
    const total = children.length;
    const hasOverflow = total > MAX_VISIBLE;
    const visibleCount = hasOverflow ? MAX_VISIBLE - 1 : total;

    if (children.length > 0) {
      this._childSize = children[0].size;
    }

    children.forEach((child, index) => {
      if (index < visibleCount) {
        child.style.removeProperty("display");
        child.style.zIndex = String(index + 1);
      } else {
        child.style.display = "none";
        child.style.removeProperty("z-index");
      }

      child.outlined = this.outlined;
    });

    this._overflowCount = hasOverflow ? total - visibleCount : 0;
  }

  @watch("outlined", { waitUntilFirstUpdate: true })
  _handleOutlinedChange() {
    const slot = this.shadowRoot?.querySelector("slot:not([name])") as HTMLSlotElement;
    if (!slot) return;
    const children = slot
      .assignedElements({ flatten: true })
      .filter((el): el is SgdsAvatar => el.tagName.toLowerCase() === "sgds-avatar");
    this._processChildren(children);
  }

  render() {
    return html`
      <div class="avatar-group" role="group">
        <slot @slotchange=${this._handleSlotChange}></slot>
        ${this._overflowCount > 0
          ? html`<sgds-avatar
              class="avatar-group__overflow"
              variant="initials"
              initials="+${this._overflowCount}"
              color="white"
              size=${this._childSize}
              ?outlined=${this.outlined}
            ></sgds-avatar>`
          : ""}
      </div>
    `;
  }
}

export default SgdsAvatarGroup;
