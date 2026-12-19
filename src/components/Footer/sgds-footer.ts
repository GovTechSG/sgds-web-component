import { html, nothing } from "lit";
import { property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import SgdsLink from "../Link/sgds-link";
import SgdsElement from "../../base/sgds-element";
import { sanitizeHref } from "../../utils/safeUrl";
import { HasSlotController } from "../../utils/slot";
import { watch } from "../../utils/watch";
import footerStyle from "./footer.css";
import gridStyle from "../../css/grid.css";
import type { SgdsFooterItem } from "./sgds-footer-item";

/**
 * @summary The footer contains supporting information for your service at the bottom of your website. All .gov.sg digital services shall contain a Global Footer Bar across all pages. The Global Footer Bar should include the name of the digital service, contact information, a privacy statement and the terms of use.
 *
 * @slot default - The slot for footer content. Use this slot if you want full control over the layout or styling. When provided, it replaces the `items` slot layout.
 * @slot title - The slot for title
 * @slot description - The slot for description
 * @slot items - the slot for the list of footer items, styled automatically with `.footer-items`. For custom layouts or styles, use the `default` slot instead.
 */
export class SgdsFooter extends SgdsElement {
  static styles = [...SgdsElement.styles, gridStyle, footerStyle];

  /** @internal */
  static dependencies = {
    "sgds-link": SgdsLink
  };

  /** Sets copyrightLiner of SgdsFooter */
  @property({ type: String })
  copyrightLiner = "Government of Singapore";

  /** href link for contacts
   * @deprecated since v3.34.0 - use the `mandatory` slot instead.
   */
  @property({ type: String })
  contactHref = "#";

  /** href link for feedback
   * @deprecated since v3.34.0 - use the `mandatory` slot instead.
   */
  @property({ type: String })
  feedbackHref = "#";

  /** href link for faq (optional)
   * @deprecated since v3.34.0 - use the `mandatory` slot instead.
   */
  @property({ type: String })
  faqHref = "";

  /** href link for sitemap (optional)
   * @deprecated since v3.34.0 — use the `mandatory` slot instead.
   */
  @property({ type: String })
  sitemapHref = "";

  /** href link for privacy statement
   * @deprecated since v3.34.0 - use the `mandatory` slot instead.
   */
  @property({ type: String })
  privacyHref = "#";

  /** href link for terms of use
   * @deprecated since v3.34.0 - use the `mandatory` slot instead.
   */
  @property({ type: String })
  termsOfUseHref = "#";

  /** Sets the layout context of the footer. Use "sidebar" when the footer is alongside a collapsible or persistent sidebar. Overlay sidebars should use "default". */
  @property({ type: String, reflect: true }) layout: "default" | "sidebar" = "default";

  /** Sets the color tone of the footer. Use "neutral" for light backgrounds (e.g. sidebar layouts). */
  @property({ type: String, reflect: true }) tone: "fixed-dark" | "neutral" = "fixed-dark";

  /** Used only for SSR to indicate the presence of the `default` slot. */
  @property({ type: Boolean }) hasDefaultSlot = false;

  /** Used only for SSR to indicate the presence of the `title` slot. */
  @property({ type: Boolean }) hasTitleSlot = false;

  /** Used only for SSR to indicate the presence of the `description` slot. */
  @property({ type: Boolean }) hasDescriptionSlot = false;

  /** Used only for SSR to indicate the presence of the `items` slot. */
  @property({ type: Boolean }) hasItemsSlot = false;

  private readonly hasSlotController = new HasSlotController(this, "[default]", "title", "description", "items");

  private _handleItemsSlotChange(e: Event) {
    const assignedElements = (e.target as HTMLSlotElement).assignedElements();
    assignedElements.forEach(el => {
      (el as SgdsFooterItem).tone = this.tone;
    });
  }

  private _handleMandatorySlotChange(e: Event) {
    this._applyMandatoryLinkProps((e.target as HTMLSlotElement).assignedElements());
  }

  /** Styles slotted mandatory links like the built-in ones and keeps the parent `<ul>`'s list semantics. */
  private _applyMandatoryLinkProps(elements: Element[]) {
    elements.forEach(el => {
      if (!(el instanceof SgdsLink)) return;
      el.size = "sm";
      el.tone = this._linkTone;
      if (!el.hasAttribute("role")) el.setAttribute("role", "listitem");
    });
  }

  @watch("tone", { waitUntilFirstUpdate: true })
  _handleToneChange() {
    const itemsSlot = this.shadowRoot?.querySelector('slot[name="items"]') as HTMLSlotElement | null;
    itemsSlot?.assignedElements().forEach(el => {
      (el as SgdsFooterItem).tone = this.tone;
    });
    const mandatorySlot = this.shadowRoot?.querySelector('slot[name="mandatory"]') as HTMLSlotElement | null;
    this._applyMandatoryLinkProps(mandatorySlot?.assignedElements() ?? []);
  }

  updated() {
    if (!this.hasDefaultSlot) this.hasDefaultSlot = this.hasSlotController.test("[default]");
    if (!this.hasTitleSlot) this.hasTitleSlot = this.hasSlotController.test("title");
    if (!this.hasDescriptionSlot) this.hasDescriptionSlot = this.hasSlotController.test("description");
    if (!this.hasItemsSlot) this.hasItemsSlot = this.hasSlotController.test("items");
  }

  private get _linkTone() {
    return this.tone === "neutral" ? "neutral" : "fixed-light";
  }

  render() {
    return html`
      <footer class="footer">
        <section
          class="${classMap({
            "footer-top": this.hasDefaultSlot || this.hasTitleSlot || this.hasDescriptionSlot || this.hasItemsSlot,
            "has-content": this.hasDefaultSlot || this.hasItemsSlot,
            "sgds-container": this.layout === "default",
            "sgds-container-sidebar": this.layout === "sidebar"
          })}"
        >
          <div class="footer-header">
            <slot name="title"></slot>
            <slot name="description"></slot>
          </div>
          <div>
            ${this.hasDefaultSlot
              ? html`<slot></slot>`
              : html`
                  <div class="footer-items">
                    <slot name="items" @slotchange=${this._handleItemsSlotChange}></slot>
                  </div>
                `}
          </div>
        </section>
        <section
          class="${classMap({
            "footer-bottom": true,
            "sgds-container": this.layout === "default",
            "sgds-container-sidebar": this.layout === "sidebar"
          })}"
        >
          <div class="footer-mandatory-links">
            <ul>
              <slot name="mandatory" @slotchange=${this._handleMandatorySlotChange}>
                <li>
                  <sgds-link size="sm" tone=${this._linkTone}
                    ><a href=${sanitizeHref(this.contactHref) ?? "#"}>Contact</a></sgds-link
                  >
                </li>
                <li>
                  <sgds-link size="sm" tone=${this._linkTone}
                    ><a href=${sanitizeHref(this.feedbackHref) ?? "#"}>Feedback</a></sgds-link
                  >
                </li>
                ${this.faqHref
                  ? html`<li>
                      <sgds-link size="sm" tone=${this._linkTone}
                        ><a href=${sanitizeHref(this.faqHref) ?? ""}>FAQ</a></sgds-link
                      >
                    </li>`
                  : nothing}
                ${this.sitemapHref
                  ? html`<li>
                      <sgds-link size="sm" tone=${this._linkTone}
                        ><a href=${sanitizeHref(this.sitemapHref) ?? ""}>Sitemap</a></sgds-link
                      >
                    </li>`
                  : nothing}
                <li>
                  <sgds-link size="sm" tone=${this._linkTone}>
                    <a href="https://tech.gov.sg/report_vulnerability" target="_blank" rel="noopener noreferrer">
                      Report Vulnerability
                    </a>
                  </sgds-link>
                </li>
                <li>
                  <sgds-link size="sm" tone=${this._linkTone}
                    ><a href=${sanitizeHref(this.privacyHref) ?? "#"}>Privacy Statement</a></sgds-link
                  >
                </li>
                <li>
                  <sgds-link size="sm" tone=${this._linkTone}
                    ><a href=${sanitizeHref(this.termsOfUseHref) ?? "#"}>Terms of Use</a></sgds-link
                  >
                </li>
              </slot>
            </ul>
            <div class="footer-copyrights">© ${new Date().getFullYear()}, ${this.copyrightLiner}</div>
          </div>
        </section>
      </footer>
    `;
  }
}

export default SgdsFooter;
