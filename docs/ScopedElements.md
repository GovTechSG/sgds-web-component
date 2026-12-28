# Scoped Custom Element Registries

## Overview

The global [CustomElementRegistry](https://developer.mozilla.org/en-US/docs/Web/API/CustomElementRegistry) only allows one class per tag name. If two libraries register different versions of the same tag, the second `define()` call throws. [Scoped Custom Element Registries](https://github.com/WICG/webcomponents/blob/gh-pages/proposals/Scoped-Custom-Element-Registries.md) solve this by letting each shadow root own a private registry.

SGDS web components use the native Scoped Custom Element Registry API (shipped in Chrome 133+ and available in all major browsers). Whenever a component uses another SGDS component internally (composition), it declares the dependency via `static dependencies` and the base class handles scoped resolution automatically.

```ts
export class SgdsDropdown extends SgdsElement {
  static dependencies = {
    "sgds-button": SgdsButton
  };

  render() {
    return html`<sgds-button>${this.togglerText}</sgds-button>`;
  }
}
```

## How it works

### CSR (client-side rendering)

When the browser supports scoped registries, `SgdsElement` passes a scoped `CustomElementRegistry` to `attachShadow()` via the `shadowRootOptions` getter. Lit's template rendering uses `document.importNode()` with the scoped registry, so all sub-components inside the shadow DOM resolve the version they were built with.

When scoped registries are not supported, the base class falls back to registering dependencies in the global registry — the same behaviour as before the native API existed.

### SSR with Declarative Shadow DOM (DSD)

> [!WARNING]
> Scoped registries are **not fully supported** for SSR-originated components that use Declarative Shadow DOM.

The root cause: DSD shadow roots are created by the HTML parser before any JavaScript runs. The spec provides `registry.initialize(shadowRoot)` to retroactively associate a scoped registry with an existing shadow root, but it does **not upgrade elements that were already parsed** into the shadow root. Those elements remain as plain `HTMLElement` and cannot be upgraded by the scoped registry. The global registry also cannot upgrade them once `initialize()` has switched the shadow root away from it.

See [lit/lit#5451](https://github.com/lit/lit/issues/5451) for the upstream discussion.

#### Current behaviour

For SSR-originated components (`this.ssr === true`), `SgdsElement` skips scoped registry setup and registers dependencies globally instead. This ensures DSD-parsed sub-components are upgraded by the global registry and are functional on first load. The trade-off is that SSR-originated components do not benefit from scoped version isolation until the browser or spec addresses this gap.

| Path | Registry used for sub-components | Version isolation |
|------|----------------------------------|-------------------|
| CSR (with scoped registry support) | Scoped (via `attachShadow`) | Yes |
| SSR / DSD | Global (via constructor) | No |
| Older browsers with no scoped registry support | Global (via constructor) | No |
