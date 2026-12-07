import { elementUpdated, expect, fixture } from "@open-wc/testing";
import { html } from "lit";
import type { SgdsStatusDot } from "../src/components";
import "../src/index";

describe("<sgds-status-dot>", () => {
  describe("dot (default)", () => {
    it("renders a dot element", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--no-icon")).to.exist;
    });

    it("defaults tone to 'accent'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.tone).to.equal("accent");
    });

    it("reflects tone attribute to the host", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot tone="danger"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.getAttribute("tone")).to.equal("danger");
    });

    it("renders with tone='danger'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot tone="danger"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--no-icon")).to.exist;
    });

    it("renders with tone='success'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot tone="success"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--no-icon")).to.exist;
    });

    it("renders with tone='neutral'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot tone="neutral"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--no-icon")).to.exist;
    });

    it("renders with tone='warning'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot tone="warning"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--no-icon")).to.exist;
    });

    it("does not render sgds-icon when iconName is not set", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector("sgds-icon")).to.not.exist;
    });
  });

  describe("icon variant", () => {
    it("renders icon container when iconName is set", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot iconName="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--icon")).to.exist;
    });

    it("renders sgds-icon when iconName is set", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot iconName="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector("sgds-icon")).to.exist;
    });

    it("passes iconName to sgds-icon name attribute", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot iconName="check"></sgds-status-dot>`);
      await elementUpdated(el);
      const icon = el.shadowRoot?.querySelector("sgds-icon");
      expect(icon?.getAttribute("name")).to.equal("check");
    });

    it("does not render plain dot when iconName is set", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot iconName="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--no-icon")).to.not.exist;
    });
  });

  describe("accessibility", () => {
    it("renders role='img' on wrapper", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot tone="danger"></sgds-status-dot>`);
      await elementUpdated(el);
      const wrapper = el.shadowRoot?.querySelector(".status-dot");
      expect(wrapper?.getAttribute("role")).to.equal("img");
    });

    it("renders aria-label matching tone on dot variant", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot tone="success"></sgds-status-dot>`);
      await elementUpdated(el);
      const wrapper = el.shadowRoot?.querySelector(".status-dot");
      expect(wrapper?.getAttribute("aria-label")).to.equal("success");
    });

    it("renders role='img' on icon variant", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot iconName="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      const wrapper = el.shadowRoot?.querySelector(".status-dot");
      expect(wrapper?.getAttribute("role")).to.equal("img");
    });

    it("renders aria-label matching iconName on icon variant", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot iconName="check"></sgds-status-dot>`);
      await elementUpdated(el);
      const wrapper = el.shadowRoot?.querySelector(".status-dot");
      expect(wrapper?.getAttribute("aria-label")).to.equal("check");
    });
  });
});
