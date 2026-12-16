import { html } from "lit";
import { property, state } from "lit/decorators.js";
import { Ref, createRef, ref } from "lit/directives/ref.js";
import { computePosition, offset, flip, shift, hide, autoUpdate, Strategy } from "@floating-ui/dom";
import SgdsElement from "../../base/sgds-element";
import SgdsCloseButton from "../CloseButton/sgds-close-button";
import popoverStyle from "./popover.css";

/**
 * @summary Popovers display rich content in a floating panel anchored to a trigger element.
 *
 * @slot trigger - The element that triggers the popover.
 * @slot title - The title displayed in the popover header.
 * @slot description - The description displayed below the title in the header.
 * @slot default - The body content of the popover.
 * @slot footer - The footer area of the popover, typically for actions.
 *
 * @event sgds-show - Emitted when show instance is called.
 * @event sgds-after-show - Emitted after the popover has been made visible and positioning is complete.
 * @event sgds-hide - Emitted when hide instance is called.
 * @event sgds-after-hide - Emitted after the popover has been hidden and transitions are complete.
 */
export class SgdsPopover extends SgdsElement {
  static styles = [...SgdsElement.styles, popoverStyle];

  /** @internal */
  static dependencies = {
    "sgds-close-button": SgdsCloseButton
  };

  private _popoverContainer: Ref<HTMLElement> = createRef();

  private _popoverPanel: Ref<HTMLElement> = createRef();

  /** The placement of the popover relative to its trigger */
  @property({ type: String }) placement: "top" | "bottom" | "left" | "right" = "bottom";

  /** The method to invoke the popover */
  @property({ type: String }) trigger: "click" | "hover" | "focus" | "hover focus" = "click";

  @state() private _open = false;

  @state() private _hasBody = false;

  @state() private _hasFooter = false;

  private _triggerElement: HTMLElement | null = null;

  private _cleanupAutoUpdate?: () => void;

  private _hoverTimeout?: ReturnType<typeof setTimeout>;

  private _hoverListenerActive = false;

  private static readonly HOVER_DELAY = 300;

  connectedCallback() {
    super.connectedCallback();
    if (this.trigger.includes("click")) {
      document.addEventListener("click", this._handleClickOutside);
    }
    document.addEventListener("keydown", this._handleKeydown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("click", this._handleClickOutside);
    document.removeEventListener("keydown", this._handleKeydown);
    this._clearHoverTimeout();
    this._removeHoverListener();
    if (this._cleanupAutoUpdate) {
      this._cleanupAutoUpdate();
      this._cleanupAutoUpdate = undefined;
    }
  }

  private _clearHoverTimeout(): void {
    if (this._hoverTimeout !== undefined) {
      clearTimeout(this._hoverTimeout);
      this._hoverTimeout = undefined;
    }
  }

  private _handleHoverMove = (e: MouseEvent): void => {
    if (!this._open) return;

    const path = e.composedPath();
    const isInsideComponent = path.includes(this);

    if (isInsideComponent) {
      this._clearHoverTimeout();
    } else if (this._hoverTimeout === undefined) {
      this._hoverTimeout = setTimeout(() => this.hide(), SgdsPopover.HOVER_DELAY);
    }
  };

  private _addHoverListener(): void {
    if (this._hoverListenerActive) return;
    this._hoverListenerActive = true;
    document.addEventListener("mousemove", this._handleHoverMove);
  }

  private _removeHoverListener(): void {
    if (!this._hoverListenerActive) return;
    this._hoverListenerActive = false;
    document.removeEventListener("mousemove", this._handleHoverMove);
  }

  private _handleDefaultSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    this._hasBody = slot.assignedElements({ flatten: true }).length > 0;
  }

  private _handleFooterSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    this._hasFooter = slot.assignedElements({ flatten: true }).length > 0;
  }

  private _handleTriggerSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    const elements = slot.assignedElements({ flatten: true }) as HTMLElement[];
    if (elements.length > 0) {
      this._triggerElement = elements[0];
      this._setupTriggerListeners(this._triggerElement);
    }
  }

  private _setupTriggerListeners(el: HTMLElement): void {
    if (this.trigger.includes("hover")) {
      el.addEventListener("mouseenter", () => {
        this._clearHoverTimeout();
        this._addHoverListener();
        this.show();
      });
    }
    if (this.trigger.includes("focus")) {
      el.addEventListener("focus", () => this.show());
      el.addEventListener("blur", () => this.hide());
    }
    if (this.trigger.includes("click")) {
      el.addEventListener("click", (e: Event) => {
        e.stopPropagation();
        this.toggle();
      });
    }
  }

  private _handleClickOutside = (e: MouseEvent) => {
    if (!this._open) return;
    if (!e.composedPath().includes(this)) {
      this.hide();
    }
  };

  private _handleKeydown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && this._open) {
      this.hide();
    }
  };

  private async _updateFloatingPosition() {
    if (!this._triggerElement || !this._popoverPanel.value) return;

    const panelEl = this._popoverPanel.value;

    const { x, y, placement, strategy, middlewareData } = await computePosition(this._triggerElement, panelEl, {
      strategy: "fixed" as Strategy,
      placement: this.placement,
      middleware: [offset(8), flip(), shift(), hide()]
    });

    if (!this._popoverPanel.value) return;

    panelEl.setAttribute("data-placement", placement);

    Object.assign(panelEl.style, {
      position: strategy,
      left: `${x}px`,
      top: `${y}px`
    });

    const { referenceHidden, escaped } = middlewareData.hide || {};
    if (referenceHidden || escaped) {
      panelEl.style.visibility = "hidden";
    } else {
      panelEl.style.visibility = "visible";
    }
  }

  /** Shows the popover */
  public async show() {
    if (this._open) return;
    this._open = true;
    this.emit("sgds-show");

    await this.updateComplete;
    await this._updateFloatingPosition();

    if (this._triggerElement && this._popoverPanel.value) {
      this._cleanupAutoUpdate = autoUpdate(this._triggerElement, this._popoverPanel.value, () =>
        this._updateFloatingPosition()
      );
    }

    this.emit("sgds-after-show");
  }

  /** Hides the popover */
  public hide() {
    if (!this._open) return;
    this.emit("sgds-hide");
    this._open = false;
    this._clearHoverTimeout();
    this._removeHoverListener();

    if (this._cleanupAutoUpdate) {
      this._cleanupAutoUpdate();
      this._cleanupAutoUpdate = undefined;
    }

    setTimeout(() => this.emit("sgds-after-hide"), 0);
  }

  /** Toggles the popover */
  public toggle() {
    this._open ? this.hide() : this.show();
  }

  render() {
    return html`
      <div ${ref(this._popoverContainer)} class="popover-placeholder">
        <slot name="trigger" @slotchange=${this._handleTriggerSlotChange}></slot>
        ${this._open
          ? html`
              <div ${ref(this._popoverPanel)} class="popover" role="dialog">
                ${this.trigger.includes("hover")
                  ? null
                  : html`<sgds-close-button size="sm" @click=${() => this.hide()}></sgds-close-button>`}
                <div class="popover-scroll">
                  <div class="popover-header">
                    <slot name="title"></slot>
                    <slot name="description"></slot>
                  </div>
                  <div class="popover-body" ?hidden=${!this._hasBody}>
                    <slot @slotchange=${this._handleDefaultSlotChange}></slot>
                  </div>
                  <div class="popover-footer" ?hidden=${!this._hasFooter}>
                    <slot name="footer" @slotchange=${this._handleFooterSlotChange}></slot>
                  </div>
                </div>
              </div>
            `
          : null}
      </div>
    `;
  }
}

export default SgdsPopover;
