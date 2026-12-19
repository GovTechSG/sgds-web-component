import "./sgds-web-component";
import { fixture, assert, expect } from "@open-wc/testing";
import { html } from "lit";
import { SgdsFooter, SgdsFooterItem, SgdsLink } from "../src/components";

describe("footer", () => {
  it("renders with default values", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer></sgds-footer>`);
    assert.shadowDom.equal(
      el,
      `
          <footer class="footer">
          <section class="sgds-container">
            <div class="footer-header">
              <slot name="title"></slot>
              <slot name="description"></slot>
            </div>
            <div>
              <div class="footer-items">
                <slot name="items"></slot>
              </div>
            </div>
          </section>
          <section class="footer-bottom sgds-container">
            <div class="footer-mandatory-links">
              <ul>
                <slot name="mandatory">
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Contact</a>
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Feedback</a>
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a
                        href="https://tech.gov.sg/report_vulnerability"
                        rel="noopener noreferrer"
                        target="_blank"
                        >Report Vulnerability</a
                      >
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Privacy Statement</a>
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Terms of Use</a>
                    </sgds-link>
                  </li>
                </slot>
              </ul>
              <div class="footer-copyrights">© ${new Date().getFullYear()}, Government of Singapore</div>
            </div>
          </section>
        </footer>
          `
    );
  });

  it("renders with default values when default slot has content", async () => {
    const el = await fixture<SgdsFooter>(
      html`
        <sgds-footer>
          <p>footer content</p>
        </sgds-footer>
      `
    );
    assert.shadowDom.equal(
      el,
      `
          <footer class="footer">
          <section class="footer-top has-content sgds-container">
            <div class="footer-header">
              <slot name="title"></slot>
              <slot name="description"></slot>
            </div>
            <div>
              <slot></slot>
            </div>
          </section>
          <section class="footer-bottom sgds-container">
            <div class="footer-mandatory-links">
              <ul>
                <slot name="mandatory">
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Contact</a>
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Feedback</a>
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a
                        href="https://tech.gov.sg/report_vulnerability"
                        rel="noopener noreferrer"
                        target="_blank"
                        >Report Vulnerability</a
                      >
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Privacy Statement</a>
                    </sgds-link>
                  </li>
                  <li>
                    <sgds-link size="sm" variant="primary" tone="fixed-light">
                      <a href="#">Terms of Use</a>
                    </sgds-link>
                  </li>
                </slot>
              </ul>
              <div class="footer-copyrights">© ${new Date().getFullYear()}, Government of Singapore</div>
            </div>
          </section>
        </footer>
          `
    );
  });

  it("content should be slotted into title", async () => {
    const el = await fixture(
      html`<sgds-footer>
        <h2 slot="title">test title</h2>
      </sgds-footer>`
    );
    expect(el.querySelector("[slot='title']")?.textContent).to.equal("test title");
  });

  it("content should be slotted into description", async () => {
    const el = await fixture(
      html`<sgds-footer>
        <h2 slot="description">test description</h2>
      </sgds-footer>`
    );
    expect(el.querySelector("[slot='description']")?.textContent).to.equal("test description");
  });

  it("copyrightLiner prop forward to approriate div el", async () => {
    const el = await fixture(html`<sgds-footer copyrightLiner="copyright liner"></sgds-footer>`);
    expect(el.shadowRoot?.querySelector(".footer-copyrights")?.textContent).to.contain("copyright liner");
  });

  it("contactHref prop forward to contact's href attr", async () => {
    const el = await fixture(html`<sgds-footer contactHref="test"></sgds-footer>`);
    expect(el.shadowRoot?.querySelector("a[href='test']")?.textContent).to.contain("Contact");
  });

  it("feedbackHref prop forward to feedback's href attr", async () => {
    const el = await fixture(html`<sgds-footer feedbackHref="test"></sgds-footer>`);
    expect(el.shadowRoot?.querySelector("a[href='test']")?.textContent).to.contain("Feedback");
  });
  it("privacyHref prop forward to Privacy Statement's href attr", async () => {
    const el = await fixture(html`<sgds-footer privacyHref="test"></sgds-footer>`);
    expect(el.shadowRoot?.querySelector("a[href='test']")?.textContent).to.contain("Privacy Statement");
  });
  it("termsOfUseHref prop forward to Terms of Use's href attr", async () => {
    const el = await fixture(html`<sgds-footer termsOfUseHref="test"></sgds-footer>`);
    expect(el.shadowRoot?.querySelector("a[href='test']")?.textContent).to.contain("Terms of Use");
  });
  it("sitemapHref prop forward to Ssitemap href attr", async () => {
    const el = await fixture(html`<sgds-footer sitemapHref="test"></sgds-footer>`);
    expect(el.shadowRoot?.querySelector("a[href='test']")?.textContent).to.contain("Sitemap");
  });
  it("faqHref prop forward to Ssitemap href attr", async () => {
    const el = await fixture(html`<sgds-footer faqHref="test"></sgds-footer>`);
    expect(el.shadowRoot?.querySelector("a[href='test']")?.textContent).to.contain("FAQ");
  });
});

describe("footer mandatory slot", () => {
  const mandatoryLinks = html`
    <sgds-link slot="mandatory"><a href="/contact">Contact Us</a></sgds-link>
    <sgds-link slot="mandatory"><a href="/feedback">Feedback</a></sgds-link>
    <sgds-link slot="mandatory"
      ><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link
    >
    <sgds-link slot="mandatory"><a href="/privacy">Privacy Statement</a></sgds-link>
    <sgds-link slot="mandatory"><a href="/terms">Terms of Use</a></sgds-link>
  `;

  it("assigns slotted links to the mandatory slot inside the mandatory links list", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer>${mandatoryLinks}</sgds-footer>`);
    const slot = el.shadowRoot?.querySelector<HTMLSlotElement>(".footer-mandatory-links ul > slot[name='mandatory']");
    expect(slot).to.exist;
    const assigned = slot?.assignedElements() ?? [];
    expect(assigned.length).to.equal(5);
    expect(assigned.map(a => a.textContent?.trim())).to.deep.equal([
      "Contact Us",
      "Feedback",
      "Report Vulnerability",
      "Privacy Statement",
      "Terms of Use"
    ]);
  });

  it("renders the default links as slot fallback when the mandatory slot is empty", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer></sgds-footer>`);
    const slot = el.shadowRoot?.querySelector<HTMLSlotElement>("slot[name='mandatory']");
    expect(slot?.assignedElements().length).to.equal(0);
    expect(slot?.querySelectorAll("li").length).to.equal(5);
  });

  it("ignores the deprecated href props when the mandatory slot is used", async () => {
    const el = await fixture<SgdsFooter>(
      html`<sgds-footer contactHref="/legacy-contact">${mandatoryLinks}</sgds-footer>`
    );
    const slot = el.shadowRoot?.querySelector<HTMLSlotElement>("slot[name='mandatory']");
    const assignedText = slot?.assignedElements().map(a => a.textContent?.trim());
    expect(assignedText).to.not.include("Contact");
    expect(el.querySelector("a[href='/legacy-contact']")).to.be.null;
  });

  it("sets size='sm' and tone='fixed-light' on slotted sgds-link by default", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer>${mandatoryLinks}</sgds-footer>`);
    const links = el.querySelectorAll<SgdsLink>("sgds-link[slot='mandatory']");
    expect(links.length).to.equal(5);
    links.forEach(link => {
      expect(link.size).to.equal("sm");
      expect(link.tone).to.equal("fixed-light");
    });
  });

  it("sets tone='neutral' on slotted sgds-link when footer tone is neutral", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer tone="neutral">${mandatoryLinks}</sgds-footer>`);
    el.querySelectorAll<SgdsLink>("sgds-link[slot='mandatory']").forEach(link => {
      expect(link.tone).to.equal("neutral");
    });
  });

  it("updates slotted sgds-link tone when footer tone changes", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer>${mandatoryLinks}</sgds-footer>`);
    el.tone = "neutral";
    await el.updateComplete;
    el.querySelectorAll<SgdsLink>("sgds-link[slot='mandatory']").forEach(link => {
      expect(link.tone).to.equal("neutral");
    });
  });

  it("sets role='listitem' on slotted sgds-link", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer>${mandatoryLinks}</sgds-footer>`);
    el.querySelectorAll("sgds-link[slot='mandatory']").forEach(link => {
      expect(link.getAttribute("role")).to.equal("listitem");
    });
  });

  it("styles slotted links registered under a different tag name", async () => {
    if (!customElements.get("renamed-footer-link")) {
      customElements.define("renamed-footer-link", class extends SgdsLink {});
    }
    const el = await fixture<SgdsFooter>(html`<sgds-footer tone="neutral">
      <renamed-footer-link slot="mandatory"><a href="#">Contact Us</a></renamed-footer-link>
    </sgds-footer>`);
    const link = el.querySelector<SgdsLink>("renamed-footer-link");
    expect(link?.size).to.equal("sm");
    expect(link?.tone).to.equal("neutral");
    expect(link?.getAttribute("role")).to.equal("listitem");
  });

  it("keeps an existing role on slotted sgds-link", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer>
      <sgds-link slot="mandatory" role="presentation"><a href="#">Contact Us</a></sgds-link>
    </sgds-footer>`);
    expect(el.querySelector("sgds-link")?.getAttribute("role")).to.equal("presentation");
  });
});

describe("footer layout prop", () => {
  it("defaults to layout='default' with no sgds-container-sidebar class", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer><p>content</p></sgds-footer>`);
    expect(el.layout).to.equal("default");

    const footerTop = el.shadowRoot?.querySelector(".footer-top");
    const footerBottom = el.shadowRoot?.querySelector(".footer-bottom");
    expect(footerTop?.classList.contains("sgds-container-sidebar")).to.be.false;
    expect(footerBottom?.classList.contains("sgds-container-sidebar")).to.be.false;
  });

  it("adds sgds-container-sidebar class to footer-top and footer-bottom when layout='sidebar'", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer layout="sidebar"><p>content</p></sgds-footer>`);
    expect(el.layout).to.equal("sidebar");

    const footerTop = el.shadowRoot?.querySelector(".footer-top");
    const footerBottom = el.shadowRoot?.querySelector(".footer-bottom");
    expect(footerTop?.classList.contains("sgds-container-sidebar")).to.be.true;
    expect(footerBottom?.classList.contains("sgds-container-sidebar")).to.be.true;
  });

  it("reflects layout attribute to the host element", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer layout="sidebar"><p>content</p></sgds-footer>`);
    expect(el.getAttribute("layout")).to.equal("sidebar");
  });

  it("removes sgds-container-sidebar class when layout changes from sidebar to default", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer layout="sidebar"><p>content</p></sgds-footer>`);
    el.layout = "default";
    await el.updateComplete;

    const footerTop = el.shadowRoot?.querySelector(".footer-top");
    const footerBottom = el.shadowRoot?.querySelector(".footer-bottom");
    expect(footerTop?.classList.contains("sgds-container-sidebar")).to.be.false;
    expect(footerBottom?.classList.contains("sgds-container-sidebar")).to.be.false;
  });
});

describe("footer tone prop", () => {
  it("defaults to tone='fixed-dark'", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer></sgds-footer>`);
    expect(el.tone).to.equal("fixed-dark");
    expect(el.getAttribute("tone")).to.equal("fixed-dark");
  });

  it("reflects tone attribute to the host element", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer tone="neutral"></sgds-footer>`);
    expect(el.getAttribute("tone")).to.equal("neutral");
  });

  it("renders mandatory links with tone='fixed-light' when tone='fixed-dark'", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer></sgds-footer>`);
    const links = el.shadowRoot?.querySelectorAll<SgdsLink>("sgds-link");
    links?.forEach(link => {
      expect(link.tone).to.equal("fixed-light");
    });
  });

  it("renders mandatory links with tone='neutral' when tone='neutral'", async () => {
    const el = await fixture<SgdsFooter>(html`<sgds-footer tone="neutral"></sgds-footer>`);
    const links = el.shadowRoot?.querySelectorAll<SgdsLink>("sgds-link");
    links?.forEach(link => {
      expect(link.tone).to.equal("neutral");
    });
  });

  it("propagates tone to sgds-footer-item children", async () => {
    const el = await fixture<SgdsFooter>(html`
      <sgds-footer tone="neutral">
        <sgds-footer-item slot="items">
          <div slot="title">Title</div>
          <sgds-link><a href="#">Link</a></sgds-link>
        </sgds-footer-item>
      </sgds-footer>
    `);
    const footerItem = el.querySelector<SgdsFooterItem>("sgds-footer-item");
    expect(footerItem?.tone).to.equal("neutral");
  });

  it("footer-item sets link tone to neutral when its tone is neutral", async () => {
    const el = await fixture<SgdsFooterItem>(html`
      <sgds-footer-item tone="neutral">
        <div slot="title">Title</div>
        <sgds-link><a href="#">Link</a></sgds-link>
      </sgds-footer-item>
    `);
    const links = el.querySelectorAll<SgdsLink>("sgds-link");
    links.forEach(l => {
      expect(l.tone).to.equal("neutral");
    });
  });
});

describe("SgdsFooterItem", () => {
  it("renders with default structure", async () => {
    const el = await fixture<SgdsFooterItem>(html` <sgds-footer-item>
      <div slot="title">Application Guidelines</div>
      <sgds-link><a href="/application-guidelines/lorem-ipsum-one/second-level-a/">hello world</a></sgds-link>
      <sgds-link><a href="/application-guidelines/lorem-ipsum-one/part-A/">Second Level B</a></sgds-link>
      <sgds-link><a href="/application-guidelines/lorem-ipsum-three/">Lorem Ipsum Three</a></sgds-link>
    </sgds-footer-item>`);
    const titleSlot = el.shadowRoot?.querySelector('slot[name="title"]');
    const defaultSlot = el.shadowRoot?.querySelector("slot:not([name])");

    expect(titleSlot).to.exist;
    expect(defaultSlot).to.exist;
  });
  it("slotted sgds-link should have tone=fixed-light and size=sm attributes added", async () => {
    const el = await fixture<SgdsFooterItem>(html`<sgds-footer-item>
      <div slot="title">Application Guidelines</div>
      <sgds-link><a href="/application-guidelines/lorem-ipsum-one/second-level-a/">hello world</a></sgds-link>
      <sgds-link><a href="/application-guidelines/lorem-ipsum-one/part-A/">Second Level B</a></sgds-link>
      <sgds-link><a href="/application-guidelines/lorem-ipsum-three/">Lorem Ipsum Three</a></sgds-link>
    </sgds-footer-item>`);
    const links = el.querySelectorAll<SgdsLink>("sgds-link");
    links.forEach(l => {
      expect(l.tone).to.equal("fixed-light");
      expect(l.size).to.equal("sm");
    });
  });
});
