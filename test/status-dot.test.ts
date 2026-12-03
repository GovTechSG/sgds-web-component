import { elementUpdated, expect, fixture } from "@open-wc/testing";
import { html } from "lit";
import type { SgdsStatusDot } from "../src/components";
import "../src/index";

describe("<sgds-status-dot>", () => {
  describe("dot variants", () => {
    it("renders a dot element", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("defaults variant to 'busy'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.variant).to.equal("busy");
    });

    it("reflects variant attribute to the host", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="online"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.getAttribute("variant")).to.equal("online");
    });

    it("renders with variant='online'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="online"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("renders with variant='offline'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="offline"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("renders with variant='away'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="away"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.exist;
    });

    it("does not render SVG icon for dot variants", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="busy"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector("svg")).to.not.exist;
    });
  });

  describe("icon variants", () => {
    it("renders icon container for variant='cross'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--icon")).to.exist;
    });

    it("renders an SVG icon for variant='cross'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector("svg")).to.exist;
    });

    it("renders icon container for variant='check'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="check"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--icon")).to.exist;
    });

    it("renders icon container for variant='add'", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="add"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot--icon")).to.exist;
    });

    it("does not render plain dot for icon variants", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      expect(el.shadowRoot?.querySelector(".status-dot")).to.not.exist;
    });
  });

  describe("accessibility", () => {
    it("renders role='img' on dot variant", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="busy"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot");
      expect(dot?.getAttribute("role")).to.equal("img");
    });

    it("renders aria-label matching variant on dot variant", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="online"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot");
      expect(dot?.getAttribute("aria-label")).to.equal("online");
    });

    it("renders role='img' on icon variant", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="cross"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot--icon");
      expect(dot?.getAttribute("role")).to.equal("img");
    });

    it("renders aria-label matching variant on icon variant", async () => {
      const el = await fixture<SgdsStatusDot>(html`<sgds-status-dot variant="check"></sgds-status-dot>`);
      await elementUpdated(el);
      const dot = el.shadowRoot?.querySelector(".status-dot--icon");
      expect(dot?.getAttribute("aria-label")).to.equal("check");
    });
  });
});
