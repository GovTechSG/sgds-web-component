// Fake "v2" components to simulate a version conflict.
// These must be registered BEFORE SGDS loads.

class FakeCloseButton extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        button { background: red; color: white; border: 2px solid darkred;
                 padding: 4px 8px; cursor: pointer; font-weight: bold; border-radius: 4px; }
      </style>
      <button>FAKE v2 CLOSE</button>
    `;
  }
}

class FakeIcon extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        span { background: orange; color: white; padding: 2px 6px;
               border-radius: 3px; font-size: 11px; font-weight: bold; }
      </style>
      <span>FAKE v2 ICON</span>
    `;
  }
}

customElements.define("sgds-close-button", FakeCloseButton);
customElements.define("sgds-icon", FakeIcon);
