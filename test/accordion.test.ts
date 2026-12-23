import "./sgds-web-component";
import { SgdsAccordionItem, SgdsAccordion } from "../src/components";
import { fixture, expect, waitUntil } from "@open-wc/testing";
import { html } from "lit";
import sinon from "sinon";

// customElements.define("sgds-accordion", SgdsAccordion);
// customElements.define("sgds-accordion-item", SgdsAccordionItem);

describe("<sgds-accordion>", () => {
  it("accordion items should contain the attribute [first,nth,last]-of-type if items is more than 2", async () => {
    const el = await fixture<SgdsAccordion>(html`
      <sgds-accordion>
        <sgds-accordion-item> Lorem ipsum </sgds-accordion-item>
        <sgds-accordion-item> Lorem ipsum </sgds-accordion-item>
        <sgds-accordion-item> Lorem ipsum </sgds-accordion-item>
        <sgds-accordion-item> Lorem ipsum </sgds-accordion-item>
      </sgds-accordion>
    `);

    const first = el.shadowRoot?.querySelector("slot")?.assignedNodes()[1];
    expect(first).to.have.attribute("first-of-type");
    const second = el.shadowRoot?.querySelector("slot")?.assignedNodes()[3];
    const third = el.shadowRoot?.querySelector("slot")?.assignedNodes()[5];
    expect(second).to.have.attribute("nth-of-type");
    expect(third).to.have.attribute("nth-of-type");

    const last = el.shadowRoot?.querySelector("slot")?.assignedNodes()[7];
    expect(last).to.have.attribute("last-of-type");
  });
});

describe("<sgds-accordion-item>", () => {
  it("button and content region should reference each other within each item", async () => {
    const el = await fixture<SgdsAccordion>(html`
      <sgds-accordion>
        <sgds-accordion-item open>
          <div slot="header">Accordion 1</div>
          <div slot="content">Content 1</div>
        </sgds-accordion-item>
        <sgds-accordion-item open>
          <div slot="header">Accordion 2</div>
          <div slot="content">Content 2</div>
        </sgds-accordion-item>
      </sgds-accordion>
    `);

    el.querySelectorAll<SgdsAccordionItem>("sgds-accordion-item").forEach(item => {
      const button = item.shadowRoot?.querySelector("button.accordion-btn");
      const region = item.shadowRoot?.querySelector("[role='region']");

      expect(button).to.exist;
      expect(region).to.exist;
      expect(item.shadowRoot?.getElementById(button?.getAttribute("aria-controls") ?? "")).to.equal(region);
      expect(item.shadowRoot?.getElementById(region?.getAttribute("aria-labelledby") ?? "")).to.equal(button);
    });
  });

  it("should be visible with the open attribute", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item open>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const body = el.shadowRoot?.querySelector<HTMLElement>(".accordion-body");

    expect(body?.hidden).to.be.false;
  });

  it("should not be visible without the open attribute", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const body = el.shadowRoot?.querySelector<HTMLElement>(".accordion-body");

    expect(getComputedStyle(body!).display).to.equal("none");
  });

  it("should emit sgds-show and sgds-after-show when calling show()", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const body = el.shadowRoot?.querySelector<HTMLElement>(".accordion-body");
    const showHandler = sinon.spy();
    const afterShowHandler = sinon.spy();

    el.addEventListener("sgds-show", showHandler);
    el.addEventListener("sgds-after-show", afterShowHandler);
    el.show();

    await waitUntil(() => showHandler.calledOnce);
    await waitUntil(() => afterShowHandler.calledOnce);

    expect(showHandler).to.have.been.calledOnce;
    expect(afterShowHandler).to.have.been.calledOnce;
    expect(body?.hidden).to.be.false;
  });

  it("should emit sgds-hide and sgds-after-hide when calling hide()", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item open>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const body = el.shadowRoot?.querySelector<HTMLElement>(".accordion-body");
    const hideHandler = sinon.spy();
    const afterHideHandler = sinon.spy();

    el.addEventListener("sgds-hide", hideHandler);
    el.addEventListener("sgds-after-hide", afterHideHandler);
    el.hide();

    await waitUntil(() => hideHandler.calledOnce);
    await waitUntil(() => afterHideHandler.calledOnce);

    expect(hideHandler).to.have.been.calledOnce;
    expect(afterHideHandler).to.have.been.calledOnce;
    expect(getComputedStyle(body!).display).to.equal("none");
  });

  it("should emit sgds-show and sgds-after-show when setting open = true", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const body = el.shadowRoot?.querySelector<HTMLElement>(".accordion-body");
    const showHandler = sinon.spy();
    const afterShowHandler = sinon.spy();

    el.addEventListener("sgds-show", showHandler);
    el.addEventListener("sgds-after-show", afterShowHandler);
    el.open = true;

    await waitUntil(() => showHandler.calledOnce);
    await waitUntil(() => afterShowHandler.calledOnce);

    expect(showHandler).to.have.been.calledOnce;
    expect(afterShowHandler).to.have.been.calledOnce;
    expect(body?.hidden).to.be.false;
  });

  it("should emit sgds-hide and sgds-after-hide when setting open = false", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item open>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const body = el.shadowRoot?.querySelector<HTMLElement>(".accordion-body");
    const hideHandler = sinon.spy();
    const afterHideHandler = sinon.spy();

    el.addEventListener("sgds-hide", hideHandler);
    el.addEventListener("sgds-after-hide", afterHideHandler);
    el.open = false;

    await waitUntil(() => hideHandler.calledOnce);
    await waitUntil(() => afterHideHandler.calledOnce);

    expect(hideHandler).to.have.been.calledOnce;
    expect(afterHideHandler).to.have.been.calledOnce;
    expect(getComputedStyle(body!).display).to.equal("none");
  });

  it("should not open when preventing sgds-show", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const showHandler = sinon.spy((event: Event) => event.preventDefault());

    el.addEventListener("sgds-show", showHandler);
    el.open = true;

    await waitUntil(() => showHandler.calledOnce);

    expect(showHandler).to.have.been.calledOnce;
    expect(el.open).to.be.false;
  });

  it("should not close when preventing sgds-hide", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item open>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const hideHandler = sinon.spy((event: Event) => event.preventDefault());

    el.addEventListener("sgds-hide", hideHandler);
    el.open = false;

    await waitUntil(() => hideHandler.calledOnce);

    expect(hideHandler).to.have.been.calledOnce;
    expect(el.open).to.be.true;
  });

  it("variant prop is forwarded to variant prop of sgds-accordion-item element", async () => {
    const el = await fixture<SgdsAccordion>(html`<sgds-accordion variant="border">
      <sgds-accordion-item>
        <div slot="header">Accordion 1</div>
        <span slot="content"
          >Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores soluta eaque fugit fuga distinctio?
          Eum.</span
        >
      </sgds-accordion-item>
    </sgds-accordion>`);
    expect(el.querySelectorAll("sgds-accordion-item")[0]).to.have.attribute("variant", "border");
  });

  it("density prop is forwarded to density prop of sgds-accordion-item element", async () => {
    const el = await fixture<SgdsAccordion>(html`<sgds-accordion density="compact">
      <sgds-accordion-item>
        <div slot="header">Accordion 1</div>
        <span slot="content"
          >Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores soluta eaque fugit fuga distinctio?
          Eum.</span
        >
      </sgds-accordion-item>
    </sgds-accordion>`);
    expect(el.querySelectorAll("sgds-accordion-item")[0]).to.have.attribute("density", "compact");
  });

  it("should be disabled when disabled = true", async () => {
    const el = await fixture<SgdsAccordionItem>(html`
      <sgds-accordion-item disabled>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </sgds-accordion-item>
    `);
    const button = el.shadowRoot?.querySelector(".accordion-btn") as HTMLButtonElement;

    expect(button?.classList.contains("disabled")).to.be.true;

    button.click();
    await el.updateComplete;

    const accordionBody = el.shadowRoot?.querySelector(".accordion-body") as HTMLButtonElement;
    expect(getComputedStyle(accordionBody!).display).to.equal("none");
  });

  it("accordion-btn should use --sgds-font-size-subtitle-sm and --sgds-line-height-2-xs for compact density", async () => {
    const el = await fixture<SgdsAccordionItem>(html`<sgds-accordion-item density="compact"></sgds-accordion-item>`);
    const button = el.shadowRoot?.querySelector<HTMLElement>(".accordion-btn");
    el.style.setProperty("--sgds-font-size-subtitle-sm", "14px");
    el.style.setProperty("--sgds-line-height-2-xs", "20px");
    await el.updateComplete;
    expect(getComputedStyle(button!).fontSize).to.equal("14px");
    expect(getComputedStyle(button!).lineHeight).to.equal("20px");
  });

  it("accordion-btn should use --sgds-font-size-subtitle-md and --sgds-line-height-xs for default density", async () => {
    const el = await fixture<SgdsAccordionItem>(html`<sgds-accordion-item></sgds-accordion-item>`);
    const button = el.shadowRoot?.querySelector<HTMLElement>(".accordion-btn");
    el.style.setProperty("--sgds-font-size-subtitle-md", "18px");
    el.style.setProperty("--sgds-line-height-xs", "24px");
    await el.updateComplete;
    expect(getComputedStyle(button!).fontSize).to.equal("18px");
    expect(getComputedStyle(button!).lineHeight).to.equal("24px");
  });

  it("accordion-btn should use --sgds-font-size-subtitle-lg and --sgds-line-height-sm for spacious density", async () => {
    const el = await fixture<SgdsAccordionItem>(html`<sgds-accordion-item density="spacious"></sgds-accordion-item>`);
    const button = el.shadowRoot?.querySelector<HTMLElement>(".accordion-btn");
    el.style.setProperty("--sgds-font-size-subtitle-lg", "24px");
    el.style.setProperty("--sgds-line-height-sm", "28px");
    await el.updateComplete;
    expect(getComputedStyle(button!).fontSize).to.equal("24px");
    expect(getComputedStyle(button!).lineHeight).to.equal("28px");
  });

  it("should have an icon slot inside the accordion button", async () => {
    const el = await fixture<SgdsAccordionItem>(html`<sgds-accordion-item></sgds-accordion-item>`);
    const button = el.shadowRoot?.querySelector(".accordion-btn");
    expect(button?.querySelector("slot[name='icon']")).to.exist;
  });

  it("should have a badge slot inside accordion-header__trailing", async () => {
    const el = await fixture<SgdsAccordionItem>(html`<sgds-accordion-item></sgds-accordion-item>`);
    const trailing = el.shadowRoot?.querySelector(".accordion-header__trailing");
    expect(trailing?.querySelector("slot[name='badge']")).to.exist;
  });
});
