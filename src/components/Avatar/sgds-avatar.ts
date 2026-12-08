import SgdsElement from "../../base/sgds-element";
import { html } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { SgdsIcon, type IconSize } from "../Icon/sgds-icon";
import { SgdsTooltip } from "../Tooltip/sgds-tooltip";
import avatarStyle from "./avatar.css";

export type AvatarIndicatorPosition = "top-right" | "bottom-right";
export type AvatarSize = "2-xs" | "xs" | "sm" | "md" | "lg";
export type AvatarTone = "blue" | "green" | "red" | "yellow" | "purple" | "cyan" | "white" | "black";

const AVATAR_TO_ICON_SIZE: Record<AvatarSize, IconSize> = {
  "2-xs": "xs",
  xs: "sm",
  sm: "md",
  md: "lg",
  lg: "xl"
};
export type AvatarVariant = "default" | "image" | "initials";

/**
 * @summary An avatar displays a user's profile image, initials, or a default icon.
 *
 * @slot indicator - Indicator content (e.g. status dot, badge) positioned on the avatar.
 * @slot anchor - An anchor element to make the avatar clickable/navigable.
 */
export class SgdsAvatar extends SgdsElement {
  static dependencies = {
    "sgds-icon": SgdsIcon,
    "sgds-tooltip": SgdsTooltip
  };

  static styles = [...SgdsElement.styles, avatarStyle];

  /** The content type displayed inside the avatar. */
  @property({ type: String, reflect: true }) variant: AvatarVariant = "default";

  /** The size of the avatar. */
  @property({ type: String, reflect: true }) size: AvatarSize = "md";

  /** The background tone of the avatar. Applies to the initials variant only. */
  @property({ type: String, reflect: true }) tone: AvatarTone = "white";

  /** Whether the initials variant uses an outlined style instead of filled. */
  @property({ type: Boolean, reflect: true }) outlined = false;

  /** The initials text to display when variant is "initials". Minimum 1 character, maximum 2 characters. */
  @property({ type: String }) initials = "";

  /** The image URL when variant is "image". */
  @property({ type: String }) src = "";

  /** Alt text for the image when variant is "image". */
  @property({ type: String }) alt = "";

  /** Whether the avatar is disabled. */
  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Position of the indicator slot. */
  @property({ type: String, reflect: true }) indicatorPosition: AvatarIndicatorPosition = "top-right";

  /** Text to display in a tooltip above the avatar on hover. When empty, no tooltip is rendered. */
  @property({ type: String }) tooltipText = "";

  /** @internal */
  @state() _hasAnchor = false;

  private _handleAnchorSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    const assigned = slot.assignedElements({ flatten: true });
    this._hasAnchor = assigned.length > 0;
  }

  private _renderDefault() {
    return html`
      <span class="avatar__icon">
        <sgds-icon name="person" size=${AVATAR_TO_ICON_SIZE[this.size]}></sgds-icon>
      </span>
    `;
  }
  private _renderImage() {
    return html` <img class="avatar__image" src=${this.src} alt=${this.alt} /> `;
  }

  private _renderInitials() {
    return html` <span class="avatar__initials">${this.initials.slice(0, 2).toUpperCase()}</span> `;
  }

  private _renderContent() {
    switch (this.variant) {
      case "image":
        return this._renderImage();
      case "initials":
        return this._renderInitials();
      case "default":
      default:
        return this._renderDefault();
    }
  }

  render() {
    const wrapperClasses = {
      avatar__wrapper: true,
      [`avatar-tone-${this.tone}`]: this.variant === "initials",
      "avatar--outlined": this.outlined,
      "avatar--disabled": this.disabled
    };

    const indicatorClasses = {
      avatar__indicator: true,
      "avatar__indicator--top-right": this.indicatorPosition === "top-right",
      "avatar__indicator--bottom-right": this.indicatorPosition === "bottom-right"
    };

    const avatarClasses = {
      avatar: true,
      "avatar--clickable": this._hasAnchor
    };

    const avatar = html`
      <div
        class=${classMap(avatarClasses)}
        role=${this._hasAnchor ? "presentation" : "img"}
        aria-label=${this._hasAnchor ? "" : this.variant === "image" ? this.alt : this.initials || "avatar"}
      >
        <div class=${classMap(wrapperClasses)}>${this._renderContent()}</div>
        <div class=${classMap(indicatorClasses)}>
          <slot name="indicator"></slot>
        </div>
        <slot name="anchor" @slotchange=${this._handleAnchorSlotChange}></slot>
      </div>
    `;

    if (this.tooltipText) {
      return html`<sgds-tooltip content=${this.tooltipText} placement="top">${avatar}</sgds-tooltip>`;
    }

    return avatar;
  }
}

export default SgdsAvatar;
