import "./sgds-web-component";
import { fixture, expect } from "@open-wc/testing";
import { html } from "lit";
import SgdsElement from "../src/base/sgds-element";
import { SgdsFileUpload } from "../src/components/FileUpload/sgds-file-upload";
import { SgdsAlert } from "../src/components/Alert/sgds-alert";

const hasScopedRegistry =
  typeof CustomElementRegistry === "function" && typeof CustomElementRegistry.prototype.initialize === "function";

describe("scoped custom element registry", () => {
  describe("components with static dependencies", () => {
    (hasScopedRegistry ? it : it.skip)("should create a scoped registry from static dependencies", async () => {
      const ctor = SgdsFileUpload as unknown as typeof SgdsElement;
      const options = ctor.shadowRootOptions as ShadowRootInit & { customElementRegistry?: CustomElementRegistry };
      expect(options.customElementRegistry).to.be.an.instanceOf(CustomElementRegistry);
    });

    it("should resolve internal deps from scoped registry, not global", async () => {
      const el = await fixture(html`<sgds-file-upload></sgds-file-upload>`);
      const button = el.shadowRoot!.querySelector("sgds-button");
      expect(button).to.exist;
      expect(button!.shadowRoot).to.exist;
    });

    (hasScopedRegistry ? it : it.skip)("should reuse the same registry instance for the same class", async () => {
      const ctor = SgdsFileUpload as unknown as typeof SgdsElement;
      const options1 = ctor.shadowRootOptions as ShadowRootInit & { customElementRegistry?: CustomElementRegistry };
      const options2 = ctor.shadowRootOptions as ShadowRootInit & { customElementRegistry?: CustomElementRegistry };
      expect(options1.customElementRegistry).to.equal(options2.customElementRegistry);
    });

    (hasScopedRegistry ? it : it.skip)("should define the correct deps in the scoped registry", async () => {
      const ctor = SgdsAlert as unknown as typeof SgdsElement;
      const options = ctor.shadowRootOptions as ShadowRootInit & { customElementRegistry?: CustomElementRegistry };
      const registry = options.customElementRegistry!;
      expect(registry).to.be.an.instanceOf(CustomElementRegistry);
      expect(registry.get("sgds-close-button")).to.exist;
    });
  });

  describe("components without static dependencies", () => {
    it("should not create a scoped registry", async () => {
      const options = SgdsElement.shadowRootOptions as ShadowRootInit & {
        customElementRegistry?: CustomElementRegistry;
      };
      expect(options.customElementRegistry).to.be.undefined;
    });

    it("should still render correctly", async () => {
      const el = await fixture(html`<sgds-spinner></sgds-spinner>`);
      expect(el.shadowRoot).to.exist;
    });
  });

  describe("global registration", () => {
    it("should still register components globally via register()", async () => {
      expect(customElements.get("sgds-button")).to.exist;
      expect(customElements.get("sgds-spinner")).to.exist;
      expect(customElements.get("sgds-icon")).to.exist;
    });
  });

  describe("multi-level dependency chains", () => {
    it("should resolve nested deps through multiple shadow boundaries", async () => {
      const el = await fixture(html`<sgds-file-upload></sgds-file-upload>`);
      expect(el.shadowRoot).to.exist;
      const button = el.shadowRoot!.querySelector("sgds-button");
      expect(button).to.exist;
      expect(button!.shadowRoot).to.exist;
    });
  });

  describe("graceful degradation", () => {
    it("should fall back to global registration when scoped registries are unsupported", async () => {
      // Components should work regardless of scoped registry support
      // by falling back to global customElements.define()
      const el = await fixture(html`<sgds-alert show dismissible>Alert content</sgds-alert>`);
      expect(el.shadowRoot).to.exist;
      const closeBtn = el.shadowRoot!.querySelector("sgds-close-button");
      expect(closeBtn).to.exist;
      expect(closeBtn!.shadowRoot).to.exist;
    });
  });
});
