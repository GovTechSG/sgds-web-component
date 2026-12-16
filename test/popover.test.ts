import "./sgds-web-component";
import { assert, expect, fixture, nextFrame, oneEvent, waitUntil } from "@open-wc/testing";
import { html } from "lit";
import { SgdsPopover } from "../src/components";
import { sendMouse } from "@web/test-runner-commands";

describe("sgds-popover", () => {
  it("is defined", () => {
    const el = document.createElement("sgds-popover");
    assert.instanceOf(el, SgdsPopover);
  });

  it("popover panel is not in DOM when closed", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    expect(el.shadowRoot?.querySelector(".popover")).to.be.null;
  });

  it("click trigger opens popover", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    (el.querySelector("[slot='trigger']") as HTMLElement).click();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).not.to.be.null;
  });

  it("close button dismisses popover", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    const closeBtn = el.shadowRoot?.querySelector("sgds-close-button") as HTMLElement;
    expect(closeBtn).not.to.be.null;
    closeBtn.click();
    await el.updateComplete;
    await waitUntil(() => !el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).to.be.null;
  });

  it("clicking outside dismisses popover", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).not.to.be.null;

    await sendMouse({ type: "click", position: [0, 0] });
    await el.updateComplete;
    await waitUntil(() => !el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).to.be.null;
  });

  it("escape key dismisses popover", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await el.updateComplete;
    await waitUntil(() => !el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).to.be.null;
  });

  it("placement prop propagates to data-placement attribute", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover placement="top">
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;

    const popover = el.shadowRoot?.querySelector(".popover") as HTMLElement;
    await waitUntil(() => popover.getAttribute("data-placement") !== null);
    expect(popover).to.have.attribute("data-placement");
  });
});

describe("Popover events", () => {
  it("fires sgds-show and sgds-after-show when popover opens", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );

    setTimeout(() => el.show());
    const showEvent = await oneEvent(el, "sgds-show");
    expect(showEvent).to.exist;

    const afterShowEvent = await oneEvent(el, "sgds-after-show");
    expect(afterShowEvent).to.exist;
  });

  it("fires sgds-show before sgds-after-show", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );

    const firedEvents: string[] = [];
    el.addEventListener("sgds-show", () => firedEvents.push("sgds-show"));
    el.addEventListener("sgds-after-show", () => firedEvents.push("sgds-after-show"));

    await el.show();
    await nextFrame();

    expect(firedEvents).to.deep.equal(["sgds-show", "sgds-after-show"]);
  });

  it("fires sgds-hide and sgds-after-hide when popover closes", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );

    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    setTimeout(() => el.hide());
    const hideEvent = await oneEvent(el, "sgds-hide");
    expect(hideEvent).to.exist;

    const afterHideEvent = await oneEvent(el, "sgds-after-hide");
    expect(afterHideEvent).to.exist;
  });

  it("fires sgds-hide before sgds-after-hide", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );

    await el.show();

    const firedEvents: string[] = [];
    el.addEventListener("sgds-hide", () => firedEvents.push("sgds-hide"));
    el.addEventListener("sgds-after-hide", () => firedEvents.push("sgds-after-hide"));

    el.hide();
    await new Promise(r => setTimeout(r, 0));

    expect(firedEvents).to.deep.equal(["sgds-hide", "sgds-after-hide"]);
  });
});

describe("Popover slots", () => {
  it("title slot renders in popover-header", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <span slot="title">My Title</span>
        <span slot="description">My Description</span>
        <p>Content</p>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    const header = el.shadowRoot?.querySelector(".popover-header");
    expect(header).not.to.be.null;
    const titleSlot = header?.querySelector("slot[name='title']") as HTMLSlotElement;
    expect(titleSlot).not.to.be.null;
    expect(titleSlot.assignedElements().length).to.be.greaterThan(0);
  });

  it("description slot renders in popover-header", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <span slot="title">Title</span>
        <span slot="description">Description text</span>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    const header = el.shadowRoot?.querySelector(".popover-header");
    expect(header).not.to.be.null;
    const descSlot = header?.querySelector("slot[name='description']") as HTMLSlotElement;
    expect(descSlot).not.to.be.null;
    expect(descSlot.assignedElements().length).to.be.greaterThan(0);
  });

  it("default slot renders in popover-body", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <span slot="title">Title</span>
        <label>Content here</label>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    const body = el.shadowRoot?.querySelector(".popover-body");
    expect(body).not.to.be.null;
    const defaultSlot = body?.querySelector("slot:not([name])") as HTMLSlotElement;
    expect(defaultSlot).not.to.be.null;
    expect(defaultSlot.assignedElements().length).to.be.greaterThan(0);
  });

  it("footer slot renders in popover-footer", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
        <div slot="footer">Footer</div>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    const footer = el.shadowRoot?.querySelector(".popover-footer");
    expect(footer).not.to.be.null;
    const footerSlot = footer?.querySelector("slot[name='footer']") as HTMLSlotElement;
    expect(footerSlot).not.to.be.null;
    expect(footerSlot.assignedElements().length).to.be.greaterThan(0);
  });
});

describe("Popover a11y", () => {
  it("popover panel has role=dialog", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    await el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));

    const popover = el.shadowRoot?.querySelector(".popover");
    expect(popover).to.have.attribute("role", "dialog");
  });
});

describe("Popover methods", () => {
  it("show() makes popover appear", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).not.to.be.null;
  });

  it("hide() makes popover disappear", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    el.show();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).not.to.be.null;

    el.hide();
    await el.updateComplete;
    await waitUntil(() => !el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).to.be.null;
  });

  it("toggle() opens then closes popover", async () => {
    const el = await fixture<SgdsPopover>(
      html`<sgds-popover>
        <sgds-button slot="trigger">Open</sgds-button>
        <p>Content</p>
      </sgds-popover>`
    );
    el.toggle();
    await el.updateComplete;
    await waitUntil(() => el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).not.to.be.null;

    el.toggle();
    await el.updateComplete;
    await waitUntil(() => !el.shadowRoot?.querySelector(".popover"));
    expect(el.shadowRoot?.querySelector(".popover")).to.be.null;
  });
});
