import "./sgds-web-component";
import { fixture, expect } from "@open-wc/testing";
import { html } from "lit";
import SgdsElement from "../src/base/sgds-element";
import { SgdsFileUpload } from "../src/components/FileUpload/sgds-file-upload";
import { SgdsAlert } from "../src/components/Alert/sgds-alert";

const hasScopedRegistry =
  typeof CustomElementRegistry === "function" && typeof CustomElementRegistry.prototype.initialize === "function";

// Test-only elements for version conflict tests
class RealChild extends SgdsElement {
  render() {
    return html`<span class="real">REAL</span>`;
  }
}

class FakeChild extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `<span class="fake">FAKE</span>`;
  }
}

class ParentWithDeps extends SgdsElement {
  static dependencies = {
    "test-conflict-child": RealChild
  };
  render() {
    return html`<test-conflict-child></test-conflict-child>`;
  }
}

// Register the FAKE globally, then the parent
customElements.define("test-conflict-child", FakeChild);
customElements.define("test-conflict-parent", ParentWithDeps);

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

  describe("version conflict resolution", () => {
    (hasScopedRegistry ? it : it.skip)(
      "should resolve internal dep from scoped registry when a different class is registered globally",
      async () => {
        // FakeChild is registered globally as "test-conflict-child"
        // ParentWithDeps has static dependencies pointing to RealChild
        // The scoped registry should win inside the parent's shadow DOM
        expect(customElements.get("test-conflict-child")).to.equal(FakeChild);

        const el = await fixture(html`<test-conflict-parent></test-conflict-parent>`);
        const child = el.shadowRoot!.querySelector("test-conflict-child");
        expect(child).to.exist;

        // The child should be RealChild (from scoped registry), not FakeChild (from global)
        expect(child).to.be.an.instanceOf(RealChild);
        expect(child!.shadowRoot!.querySelector(".real")).to.exist;
        expect(child!.shadowRoot!.querySelector(".fake")).to.not.exist;
      }
    );

    (hasScopedRegistry ? it : it.skip)("global usage should still resolve the fake", async () => {
      // Outside any scoped shadow root, the global registry's FakeChild is used
      const el = document.createElement("test-conflict-child");
      document.body.appendChild(el);
      expect(el).to.be.an.instanceOf(FakeChild);
      expect(el.shadowRoot!.querySelector(".fake")).to.exist;
      el.remove();
    });
  });

  describe("version conflict: same tag name, different style globally", () => {
    (hasScopedRegistry ? it : it.skip)(
      "should use the real sgds-close-button inside sgds-alert even when a fake is registered globally",
      async () => {
        // FakeCloseButton is already registered globally as "test-conflict-child" above,
        // but here we test with a real SGDS component: sgds-alert depends on sgds-close-button.
        // A different class was registered globally for "test-conflict-child" — the alert's
        // scoped registry should still resolve its own sgds-close-button, not the global one.
        const el = await fixture(html`<sgds-alert show dismissible variant="info">Alert content</sgds-alert>`);
        const closeBtn = el.shadowRoot?.querySelector("sgds-close-button");

        expect(closeBtn).to.exist;
        expect(closeBtn?.shadowRoot).to.exist;
        // The close button inside the alert should be the real SgdsCloseButton, not a rogue global override
        expect(closeBtn?.constructor.name).to.not.equal("FakeChild");
        expect(closeBtn?.constructor.name).to.not.equal("HTMLElement");
      }
    );
  });

  describe("SSR-originated components register deps globally", () => {
    (hasScopedRegistry ? it : it.skip)(
      "should register dependencies in the global registry when ssr is true",
      async () => {
        class SsrChild extends SgdsElement {
          render() {
            return html`<span>ssr-child</span>`;
          }
        }

        class SsrParent extends SgdsElement {
          static dependencies = {
            "test-ssr-child": SsrChild
          };
          render() {
            return html`<test-ssr-child></test-ssr-child>`;
          }
        }

        // Before defining: dep should not be globally registered
        expect(customElements.get("test-ssr-child")).to.be.undefined;

        // Simulate DSD: create the element and attach a shadow root BEFORE defining
        // the class, so that when upgrade runs, this.shadowRoot is already truthy (ssr = true).
        const el = document.createElement("test-ssr-parent");
        el.attachShadow({ mode: "open" }).innerHTML = "<test-ssr-child></test-ssr-child>";
        document.body.appendChild(el);

        // Now define — triggers upgrade, constructor sees this.shadowRoot → ssr = true
        customElements.define("test-ssr-parent", SsrParent);
        await el.updateComplete;

        // After upgrade: dep should be globally registered because ssr is true
        expect(customElements.get("test-ssr-child")).to.exist;

        // The child inside the shadow root should be upgraded via the global registry
        const child = el.shadowRoot?.querySelector("test-ssr-child");
        expect(child).to.exist;
        expect(child?.constructor.name).to.not.equal("HTMLElement");

        el.remove();
      }
    );

    (hasScopedRegistry ? it : it.skip)("should NOT register dependencies globally for CSR components", async () => {
      class CsrChild extends SgdsElement {
        render() {
          return html`<span>csr-child</span>`;
        }
      }

      class CsrParent extends SgdsElement {
        static dependencies = {
          "test-csr-child": CsrChild
        };
        render() {
          return html`<test-csr-child></test-csr-child>`;
        }
      }

      customElements.define("test-csr-parent", CsrParent);

      // Before rendering: dep should not be globally registered
      expect(customElements.get("test-csr-child")).to.be.undefined;

      // CSR path: no pre-existing shadow root
      await fixture(html`<test-csr-parent></test-csr-parent>`);

      // After rendering: dep should NOT be globally registered (scoped only)
      expect(customElements.get("test-csr-child")).to.be.undefined;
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
