import { isServer, LitElement, type CSSResult } from "lit";
import style from "./sgds-element.css";
import { property } from "lit/decorators.js";

/** @internal Whether the browser supports native scoped custom element registries*/
const hasScopedRegistry =
  !isServer &&
  typeof CustomElementRegistry === "function" &&
  typeof CustomElementRegistry.prototype.initialize === "function";

export default class SgdsElement extends LitElement {
  static styles: CSSResult[] = [style];
  /**@internal Set to true in SSR environment, continues to be true in the client to signify that component came from ssr origins */
  @property({ type: Boolean }) ssr = isServer || Boolean(this.shadowRoot);

  /** Emits a custom event with more convenient defaults. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  emit<T = any>(name: string, options?: CustomEventInit<T>) {
    const event = new CustomEvent(name, {
      bubbles: true,
      cancelable: false,
      composed: true,
      detail: {},
      ...options
    });

    this.dispatchEvent(event);

    return event;
  }
  static define(name: string, elementConstructor = this, options: ElementDefinitionOptions = {}) {
    const currentlyRegisteredConstructor = customElements.get(name) as CustomElementConstructor | typeof SgdsElement;

    if (!currentlyRegisteredConstructor) {
      // We try to register as the actual class first. If for some reason that fails, we fall back to anonymous classes.
      // customElements can only have 1 class of the same "object id" per registry, so that is why the try {} catch {} exists.
      // Some tools like Jest Snapshots and if you import the constructor and call `new SgdsButton()` they will fail with
      //   the anonymous class version.
      try {
        customElements.define(name, elementConstructor, options);
      } catch (_err) {
        customElements.define(name, class extends elementConstructor {}, options);
      }
      return;
    }
  }
  /** @internal */
  static dependencies: Record<string, typeof SgdsElement> = {};

  /** @internal Scoped registry instance, created once per class that has dependencies */
  private static _scopedRegistry?: CustomElementRegistry;

  /**
   * Returns shadow root options with a scoped CustomElementRegistry when the class
   * has static dependencies. This ensures internal sub-components always resolve the
   * version they were built with, regardless of what is in the global registry.
   * @see https://developer.mozilla.org/en-US/docs/Web/API/CustomElementRegistry/CustomElementRegistry
   */
  static get shadowRootOptions(): ShadowRootInit {
    const deps = this.dependencies;

    if (!hasScopedRegistry || Object.keys(deps).length === 0) {
      return { mode: "open" };
    }

    // Create and cache a scoped registry per class (not per instance)
    if (!Object.prototype.hasOwnProperty.call(this, "_scopedRegistry")) {
      const registry = new CustomElementRegistry();
      for (const [name, ctor] of Object.entries(deps)) {
        try {
          registry.define(name, ctor as unknown as CustomElementConstructor);
        } catch {
          /* already defined in this registry */
        }
      }
      this._scopedRegistry = registry;
    }

    return { mode: "open", customElementRegistry: this._scopedRegistry as CustomElementRegistry };
  }

  createRenderRoot() {
    const ctor = this.constructor as typeof SgdsElement;

    // SSR path: shadow root already exists from DSD, associate scoped registry via initialize()
    // Must read _scopedRegistry before super call for SSR, trigger getter to ensure it's created
    if (this.shadowRoot && hasScopedRegistry && Object.keys(ctor.dependencies).length > 0) {
      // Access shadowRootOptions to ensure the scoped registry is created before we read it
      const { customElementRegistry: registry } = ctor.shadowRootOptions as ShadowRootInit & {
        customElementRegistry?: CustomElementRegistry;
      };
      if (registry) {
        try {
          registry.initialize(this.shadowRoot);
        } catch {
          /* graceful fallback if initialize() fails */
        }
      }
    }

    // super.createRenderRoot() calls attachShadow(shadowRootOptions),
    // which triggers the getter that creates _scopedRegistry
    const root = super.createRenderRoot();

    // Now _scopedRegistry is available
    const registry = ctor._scopedRegistry;

    // Tell lit-html to clone templates using the scoped registry.
    // document.importNode accepts { customElementRegistry } as the second arg.
    // Current Lit (pre-PR#5246) requires creationScope.importNode override.
    // Once Lit merges PR#5260, this simplifies to: this.renderOptions.creationScope ??= root;
    if (registry && root instanceof ShadowRoot) {
      this.renderOptions.creationScope = {
        importNode(node: Node) {
          return document.importNode(node, { customElementRegistry: registry });
        }
      };
    }

    return root;
  }

  constructor() {
    super();
    const ctor = this.constructor as typeof SgdsElement;
    // Only register deps globally when scoped registry is not available (graceful degradation)
    if (!ctor._scopedRegistry) {
      Object.entries(ctor.dependencies).forEach(([name, component]) => {
        ctor.define(name, component);
      });
    }
  }

  protected firstUpdated(changedProperties: Parameters<LitElement["firstUpdated"]>[0]): void {
    super.firstUpdated(changedProperties);
    // This is a fix to workaround SSR not being able to catch slotchange events.
    // https://github.com/lit/lit/discussions/4697
    if (this.ssr) {
      this.shadowRoot?.querySelectorAll("slot").forEach(slotElement => {
        slotElement.dispatchEvent(new Event("slotchange", { bubbles: true, composed: false, cancelable: false }));
      });
    }
  }
}
