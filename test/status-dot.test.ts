import { elementUpdated, expect, fixture } from "@open-wc/testing";
import { html } from "lit";
import type { SgdsStatusDot } from "../src/components";
import "../src/index";

describe("<sgds-status-dot>", () => {
  describe("dot indicators", () => {
    it("renders a dot element", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("defaults indicator to 'busy'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.indicator).to.equal("busy");
    });

    it("reflects indicator attribute to the host", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="online"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.getAttribute("indicator")).to.equal("online");
    });

    it("renders with indicator='online'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="online"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("renders with indicator='offline'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="offline"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("renders with indicator='away'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="away"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("does not render SVG icon for dot indicators", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="busy"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector("svg")).to.not.exist;
    });
  });

  describe("icon indicators", () => {
    it("renders icon container for indicator='cross'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--icon")).to.exist;
    });

    it("renders an SVG icon for indicator='cross'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector("svg")).to.exist;
    });

    it("renders icon container for indicator='check'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="check"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--icon")).to.exist;
    });

    it("renders icon container for indicator='add'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="add"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--icon")).to.exist;
    });

    it("does not render plain dot for icon indicators", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.not.exist;
    });
  });

  describe("accessibility", () => {
    it("renders role='img' on dot indicator", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="busy"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot");
      expect(dot?.getAttribute("role")).to.equal("img");
    });

    it("renders aria-label matching variant on dot indicator", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="online"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot");
      expect(dot?.getAttribute("aria-label")).to.equal("online");
    });

    it("renders role='img' on icon indicator", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot--icon");
      expect(dot?.getAttribute("role")).to.equal("img");
    });

    it("renders aria-label matching variant on icon indicator", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot indicator="check"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot--icon");
      expect(dot?.getAttribute("aria-label")).to.equal("check");
    });
  });
});
