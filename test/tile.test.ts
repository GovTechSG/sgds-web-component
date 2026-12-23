import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { expect, fixture, oneEvent, waitUntil } from "@open-wc/testing";
import { sendKeys } from "@web/test-runner-commands";
import { SgdsTile } from "../src/components";
import "../src/index";

describe("<sgds-tile>", () => {
  it("is defined and defaults to variant none, media-position start", async () => {
    const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
    expect(el).to.be.instanceOf(SgdsTile);
    expect(el.variant).to.equal("none");
    expect(el.mediaPosition).to.equal("start");
    expect(el.shadowRoot?.querySelector(".tile-control")).to.be.null;
  });

  ["checkbox", "radio", "switch"].forEach(variant => {
    it(`renders sgds-${variant} for variant="${variant}"`, async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant}></sgds-tile>`);
      expect(el.shadowRoot?.querySelector(`.tile-control sgds-${variant}`)).to.exist;
    });
  });

  it("start layout is a single row of media, info, control", async () => {
    const el = await fixture<SgdsTile>(html`
      <sgds-tile variant="switch" style="display: block; width: 400px">
        <div slot="media" style="width: 40px; height: 40px"></div>
        <span slot="title">T</span>
        Description
      </sgds-tile>
    `);
    const root = el.shadowRoot!;
    const tile = root.querySelector(".tile")!;
    expect(tile.classList.contains("media-start")).to.be.true;
    expect(getComputedStyle(tile).flexWrap).to.equal("nowrap");
    const media = el.querySelector("[slot=media]")!.getBoundingClientRect();
    const info = root.querySelector(".tile-info")!.getBoundingClientRect();
    const control = root.querySelector(".tile-control")!.getBoundingClientRect();
    expect(media.right).to.be.at.most(info.left);
    expect(info.right).to.be.at.most(control.left);
  });

  it("top layout puts the media and control in one row above the info", async () => {
    const el = await fixture<SgdsTile>(html`
      <sgds-tile variant="checkbox" mediaPosition="top" style="display: block; width: 400px">
        <div slot="media" style="width: 40px; height: 40px"></div>
        <span slot="title">T</span>
        Description
      </sgds-tile>
    `);
    const root = el.shadowRoot!;
    const tile = root.querySelector(".tile")!;
    expect(getComputedStyle(tile).flexWrap).to.equal("wrap");
    const media = el.querySelector("[slot=media]")!.getBoundingClientRect();
    const info = root.querySelector(".tile-info")!.getBoundingClientRect();
    const control = root.querySelector(".tile-control")!.getBoundingClientRect();
    expect(control.top).to.equal(media.top);
    expect(control.left).to.be.greaterThan(media.right);
    expect(info.top).to.be.at.least(media.bottom);
    // the control is at the end of the row
    expect(Math.abs(root.querySelector(".tile")!.getBoundingClientRect().right - control.right)).to.be.lessThan(20);
  });

  it("forwards checked and disabled to the control", async () => {
    const el = await fixture<SgdsTile>(html`<sgds-tile variant="switch" checked disabled></sgds-tile>`);
    const control = el.shadowRoot!.querySelector("sgds-switch")!;
    expect(control.checked).to.be.true;
    expect(control.disabled).to.be.true;
  });

  it("toggles checked when the tile is clicked", async () => {
    const el = await fixture<SgdsTile>(html`<sgds-tile variant="switch"></sgds-tile>`);
    (el.shadowRoot!.querySelector(".tile") as HTMLElement).click();
    await el.updateComplete;
    expect(el.checked).to.be.true;
  });

  describe("form behaviour", () => {
    it("submits its value only when checked, defaulting to on", async () => {
      const form = await fixture<HTMLFormElement>(
        html`<form><sgds-tile name="t" variant="checkbox"></sgds-tile></form>`
      );
      const tile = form.querySelector("sgds-tile")!;
      expect(new FormData(form).has("t")).to.be.false;
      tile.checked = true;
      await tile.updateComplete;
      expect(new FormData(form).get("t")).to.equal("on");
      tile.value = "yes";
      await tile.updateComplete;
      expect(new FormData(form).get("t")).to.equal("yes");
    });

    it("variant none never submits", async () => {
      const form = await fixture<HTMLFormElement>(html`<form><sgds-tile name="t" checked></sgds-tile></form>`);
      expect(new FormData(form).has("t")).to.be.false;
    });

    ["checkbox", "radio"].forEach(variant => {
      it(`required ${variant} is invalid until checked`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant} required></sgds-tile>`);
        expect(el.checkValidity()).to.be.false;
        expect(el.validity.valueMissing).to.be.true;
        el.checked = true;
        await el.updateComplete;
        expect(el.checkValidity()).to.be.true;
      });
    });

    it("variant switch is not a form control: it never submits and is never invalid", async () => {
      const form = await fixture<HTMLFormElement>(
        html`<form><sgds-tile name="t" variant="switch" required hasFeedback checked></sgds-tile></form>`
      );
      const tile = form.querySelector("sgds-tile")!;
      expect(new FormData(form).has("t")).to.be.false;
      tile.checked = false;
      await tile.updateComplete;
      expect(tile.checkValidity()).to.be.true;
      expect(form.reportValidity()).to.be.true;
      const inner = tile.shadowRoot!.querySelector(".tile")!;
      expect(inner.hasAttribute("aria-required")).to.be.false;
      expect(inner.hasAttribute("aria-invalid")).to.be.false;
      (inner as HTMLElement).click();
      await tile.updateComplete;
      expect(tile.checked).to.be.true;
      expect(new FormData(form).has("t")).to.be.false;
    });

    it("switch sgds-change detail has only checked, a checkbox also has its value", async () => {
      const sw = await fixture<SgdsTile>(html`<sgds-tile variant="switch" value="x"></sgds-tile>`);
      const cb = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" value="x"></sgds-tile>`);
      setTimeout(() => (sw.shadowRoot!.querySelector(".tile") as HTMLElement).click());
      expect((await oneEvent(sw, "sgds-change")).detail).to.deep.equal({ checked: true });
      setTimeout(() => (cb.shadowRoot!.querySelector(".tile") as HTMLElement).click());
      expect((await oneEvent(cb, "sgds-change")).detail).to.deep.equal({ checked: true, value: "x" });
    });

    it("required variant none is always valid", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile required></sgds-tile>`);
      expect(el.checkValidity()).to.be.true;
    });

    it("sets invalid and the invalid style after reportValidity of a form", async () => {
      const form = await fixture<HTMLFormElement>(
        html`<form>
          <sgds-tile variant="checkbox" required hasFeedback></sgds-tile>
        </form>`
      );
      const tile = form.querySelector("sgds-tile")!;
      expect(form.reportValidity()).to.be.false;
      await tile.updateComplete;
      expect(tile.invalid).to.be.true;
      expect(tile.shadowRoot!.querySelector(".invalid-feedback")).to.be.null;
      expect(tile.shadowRoot!.querySelector(".tile")!.classList.contains("is-invalid")).to.be.true;
    });

    it("clears invalid when the user checks the control", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" required hasFeedback></sgds-tile>`);
      el.reportValidity();
      await el.updateComplete;
      expect(el.invalid).to.be.true;
      (el.shadowRoot!.querySelector(".tile") as HTMLElement).click();
      await el.updateComplete;
      expect(el.invalid).to.be.false;
    });

    it("does not validate when noValidate", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" required noValidate></sgds-tile>`);
      expect(el.checkValidity()).to.be.true;
    });

    it("form reset restores the initial checked state", async () => {
      const form = await fixture<HTMLFormElement>(
        html`<form><sgds-tile name="t" variant="checkbox" checked></sgds-tile></form>`
      );
      const tile = form.querySelector("sgds-tile")!;
      tile.checked = false;
      await tile.updateComplete;
      form.reset();
      await tile.updateComplete;
      expect(tile.checked).to.be.true;
    });
  });

  describe("SSR", () => {
    it("shows the title when there is one, and hides the title wrapper when there is none", async () => {
      const withTitle = await fixture<SgdsTile>(html`<sgds-tile><span slot="title">T</span></sgds-tile>`);
      expect(withTitle.shadowRoot!.querySelector(".tile-title")!.hasAttribute("hidden")).to.be.false;
      const without = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      expect(without.shadowRoot!.querySelector(".tile-title")!.hasAttribute("hidden")).to.be.true;
    });

    it("the title shows again when it is added later", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      const span = document.createElement("span");
      span.slot = "title";
      span.textContent = "T";
      el.appendChild(span);
      await waitUntil(() => !el.shadowRoot!.querySelector(".tile-title")!.hasAttribute("hidden"));
    });

    it("the hidden input has no present disabled, required or checked attribute when the tile has none of them, as the server would render", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox"></sgds-tile>`);
      const input = el.shadowRoot!.querySelector("input")!;
      ["disabled", "required", "checked"].forEach(name => expect(input.hasAttribute(name), name).to.be.false);
    });

    it("the hidden input follows the properties, also after the user interacted with the tile", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" required></sgds-tile>`);
      const input = el.shadowRoot!.querySelector("input")!;
      (el.shadowRoot!.querySelector(".tile") as HTMLElement).click();
      await el.updateComplete;
      expect(input.checked).to.be.true;
      el.checked = false;
      await el.updateComplete;
      expect(input.checked).to.be.false;
      el.disabled = true;
      await el.updateComplete;
      expect(input.disabled).to.be.true;
      el.disabled = false;
      await el.updateComplete;
      expect(input.disabled).to.be.false;
    });
  });

  describe("size", () => {
    const themeLinks = ["/src/themes/root.css", "/src/themes/day.css", "/src/css/sgds.css"];
    const measure = async (size?: string) => {
      const wrap = await fixture<HTMLElement>(html`<div>
        ${themeLinks.map(href => html`<link rel="stylesheet" href=${href} />`)}
        <sgds-tile variant="checkbox" size=${ifDefined(size)}
          ><div slot="media" style="width: 10px; height: 10px"></div>
          <span slot="title">T</span>Description</sgds-tile
        >
      </div>`);
      // the theme tokens must be loaded before measuring, a fixed wait is not enough when the whole suite runs
      await waitUntil(() => {
        const cs = getComputedStyle(wrap);
        return ["--sgds-gap-2-xs", "--sgds-padding-sm", "--sgds-font-size-label-xs", "--sgds-line-height-3-xs"].every(
          name => cs.getPropertyValue(name).trim() !== ""
        );
      });
      const tile = wrap.querySelector("sgds-tile") as SgdsTile;
      await tile.updateComplete;
      const root = tile.shadowRoot!;
      const cs = (sel: string) => getComputedStyle(root.querySelector(sel)!);
      const token = (name: string) => {
        const probe = document.createElement("div");
        probe.style.padding = `var(${name})`;
        wrap.appendChild(probe);
        const v = getComputedStyle(probe).paddingTop;
        probe.remove();
        return v;
      };
      return { tile, cs, token };
    };

    it("defaults to lg and reflects", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      expect(el.size).to.equal("lg");
      expect(el.getAttribute("size")).to.equal("lg");
    });

    it("lg uses padding-md, gap-sm between media and content, gap-2-xs between title and description", async () => {
      const { tile, cs, token } = await measure();
      expect(cs(".tile").paddingTop).to.equal(token("--sgds-padding-md"));
      expect(getComputedStyle(tile.querySelector("[slot=media]")!).marginInlineEnd).to.equal(token("--sgds-gap-sm"));
      expect(cs(".tile-info").rowGap).to.equal(token("--sgds-gap-2-xs"));
    });

    it("md uses padding-sm, gap-xs between media and content, no gap between title and description", async () => {
      const { tile, cs, token } = await measure("md");
      expect(cs(".tile").paddingTop).to.equal(token("--sgds-padding-sm"));
      expect(getComputedStyle(tile.querySelector("[slot=media]")!).marginInlineEnd).to.equal(token("--sgds-gap-xs"));
      expect(cs(".tile-info").rowGap).to.equal(token("--sgds-gap-none"));
    });

    const typeToken = async (wrap: HTMLElement, fontName: string, lineName: string) => {
      const probe = document.createElement("div");
      probe.style.fontSize = `var(${fontName})`;
      probe.style.lineHeight = `var(${lineName})`;
      wrap.appendChild(probe);
      const cs = getComputedStyle(probe);
      const out = { fontSize: cs.fontSize, lineHeight: cs.lineHeight };
      probe.remove();
      return out;
    };

    [
      [
        "lg",
        undefined,
        "--sgds-font-size-label-md",
        "--sgds-line-height-xs",
        "--sgds-font-size-label-sm",
        "--sgds-line-height-2-xs"
      ],
      [
        "md",
        "md",
        "--sgds-font-size-label-sm",
        "--sgds-line-height-2-xs",
        "--sgds-font-size-label-xs",
        "--sgds-line-height-3-xs"
      ]
    ].forEach(([name, size, titleFont, titleLine, descFont, descLine]) => {
      it(`${name} title and description use the ${name} font size and line height`, async () => {
        const { tile } = await measure(size);
        const wrap = tile.parentElement as HTMLElement;
        const title = getComputedStyle(tile.querySelector("[slot=title]")!);
        const desc = getComputedStyle(tile.shadowRoot!.querySelector(".tile-info > slot:not([name])")!);
        const expectedTitle = await typeToken(wrap, titleFont!, titleLine!);
        const expectedDesc = await typeToken(wrap, descFont!, descLine!);
        expect(title.fontSize).to.equal(expectedTitle.fontSize);
        expect(title.lineHeight).to.equal(expectedTitle.lineHeight);
        expect(desc.fontSize).to.equal(expectedDesc.fontSize);
        expect(desc.lineHeight).to.equal(expectedDesc.lineHeight);
      });
    });

    ["checkbox", "radio"].forEach(variant => {
      it(`the inner ${variant} follows the size of the tile`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant}></sgds-tile>`);
        const control = () => el.shadowRoot!.querySelector(`sgds-${variant}`) as HTMLElement & { size: string };
        expect(control().size).to.equal("lg");
        el.size = "md";
        await el.updateComplete;
        expect(control().size).to.equal("md");
        expect(control().getAttribute("size")).to.equal("md");
      });
    });

    it("top layout puts the control at the end of the row and the info under it when there is no media", async () => {
      const wrap = await fixture<HTMLElement>(html`<div>
        ${themeLinks.map(href => html`<link rel="stylesheet" href=${href} />`)}
        <sgds-tile variant="checkbox" mediaPosition="top" style="display: block; width: 400px"
          ><span slot="title">T</span>Description</sgds-tile
        >
      </div>`);
      await waitUntil(() => getComputedStyle(wrap).getPropertyValue("--sgds-padding-md").trim() !== "");
      const tile = wrap.querySelector("sgds-tile") as SgdsTile;
      await tile.updateComplete;
      const root = tile.shadowRoot!;
      const outer = root.querySelector(".tile")!.getBoundingClientRect();
      const control = root.querySelector(".tile-control")!.getBoundingClientRect();
      const info = root.querySelector(".tile-info")!.getBoundingClientRect();
      expect(info.top).to.be.at.least(control.bottom);
      expect(Math.abs(outer.right - control.right)).to.be.lessThan(20);
    });

    it("md keeps the padding compensation when selected", async () => {
      const { tile, cs, token } = await measure("md");
      tile.checked = true;
      await tile.updateComplete;
      const padding = parseFloat(token("--sgds-padding-sm"));
      expect(parseFloat(cs(".tile").paddingTop)).to.equal(padding - 1);
    });
  });

  describe("accessibility and focus", () => {
    ["checkbox", "radio", "switch"].forEach(variant => {
      it(`${variant} tile is a focusable ${variant} with aria-checked, and the inner control is inert`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant}><span slot="title">T</span></sgds-tile>`);
        const tile = el.shadowRoot!.querySelector(".tile")!;
        expect(tile.getAttribute("role")).to.equal(variant);
        expect(tile.getAttribute("tabindex")).to.equal("0");
        expect(tile.getAttribute("aria-checked")).to.equal("false");
        const control = el.shadowRoot!.querySelector(`sgds-${variant}`)!;
        expect(control.hasAttribute("inert")).to.be.true;
        expect(control.getAttribute("aria-hidden")).to.equal("true");
        el.checked = true;
        await el.updateComplete;
        expect(tile.getAttribute("aria-checked")).to.equal("true");
      });
    });

    it("variant none is a focusable button without aria-checked", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      const tile = el.shadowRoot!.querySelector(".tile")!;
      expect(tile.getAttribute("role")).to.equal("button");
      expect(tile.getAttribute("tabindex")).to.equal("0");
      expect(tile.hasAttribute("aria-checked")).to.be.false;
    });

    it("a disabled tile is not focusable and is aria-disabled", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" disabled></sgds-tile>`);
      const tile = el.shadowRoot!.querySelector(".tile")!;
      expect(tile.hasAttribute("tabindex")).to.be.false;
      expect(tile.getAttribute("aria-disabled")).to.equal("true");
    });

    it("focus() focuses the tile", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox"></sgds-tile>`);
      el.focus();
      expect(el.shadowRoot!.activeElement).to.equal(el.shadowRoot!.querySelector(".tile"));
    });

    ["checkbox", "radio", "switch"].forEach(variant => {
      ["Space", "Enter"].forEach(key => {
        it(`${key} checks a ${variant} tile`, async () => {
          const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant}></sgds-tile>`);
          el.focus();
          await sendKeys({ press: key });
          await el.updateComplete;
          expect(el.checked).to.be.true;
        });
      });
    });

    it("Space and Enter uncheck a checkbox tile again", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" checked></sgds-tile>`);
      el.focus();
      await sendKeys({ press: "Enter" });
      await el.updateComplete;
      expect(el.checked).to.be.false;
    });

    it("a radio tile is checked by Space but not unchecked by it", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="radio"></sgds-tile>`);
      el.focus();
      await sendKeys({ press: "Space" });
      await el.updateComplete;
      expect(el.checked).to.be.true;
      await sendKeys({ press: "Space" });
      await el.updateComplete;
      expect(el.checked).to.be.true;
    });

    it("emits sgds-change once per user change", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="switch"></sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-change", () => count++);
      (el.shadowRoot!.querySelector(".tile") as HTMLElement).click();
      await el.updateComplete;
      expect(count).to.equal(1);
    });
  });

  describe("disabled", () => {
    it("shows not-allowed and blocks pointer events inside", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="switch" disabled></sgds-tile>`);
      const cs = getComputedStyle(el);
      expect(cs.cursor).to.equal("not-allowed");
      expect(getComputedStyle(el.shadowRoot!.querySelector(".tile")!).pointerEvents).to.equal("none");
    });
  });

  describe("click anywhere", () => {
    ["checkbox", "radio", "switch"].forEach(variant => {
      it(`clicking the info area checks the ${variant}`, async () => {
        const el = await fixture<SgdsTile>(
          html`<sgds-tile variant=${variant}><span slot="title">T</span>D</sgds-tile>`
        );
        (el.shadowRoot!.querySelector(".tile-info") as HTMLElement).click();
        await el.updateComplete;
        expect(el.checked).to.be.true;
      });
    });

    it("toggles a checkbox tile back off on a second click", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox"></sgds-tile>`);
      const info = el.shadowRoot!.querySelector(".tile-info") as HTMLElement;
      info.click();
      await el.updateComplete;
      info.click();
      await el.updateComplete;
      expect(el.checked).to.be.false;
    });

    it("does not toggle when a slotted link is clicked", async () => {
      const el = await fixture<SgdsTile>(
        html`<sgds-tile variant="checkbox"><a href="#x" id="lnk">link</a></sgds-tile>`
      );
      (el.querySelector("#lnk") as HTMLElement).click();
      await el.updateComplete;
      expect(el.checked).to.be.false;
    });

    it("does not toggle when disabled", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" disabled></sgds-tile>`);
      (el.shadowRoot!.querySelector(".tile-info") as HTMLElement).click();
      await el.updateComplete;
      expect(el.checked).to.be.false;
    });

    it("variant none is never checked by a click", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      (el.shadowRoot!.querySelector(".tile-info") as HTMLElement).click();
      await el.updateComplete;
      expect(el.checked).to.be.false;
    });
  });

  describe("action tile (variant none)", () => {
    it("emits sgds-click when the tile is clicked", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile><span slot="title">T</span>D</sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-click", () => count++);
      (el.shadowRoot!.querySelector(".tile-info") as HTMLElement).click();
      expect(count).to.equal(1);
    });

    ["Enter", "Space"].forEach(key => {
      it(`${key} emits a single sgds-click`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
        let count = 0;
        el.addEventListener("sgds-click", () => count++);
        el.focus();
        await sendKeys({ press: key });
        expect(count).to.equal(1);
      });
    });

    it("does not emit sgds-click when a slotted link is clicked", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile><a href="#x" id="lnk">link</a></sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-click", () => count++);
      (el.querySelector("#lnk") as HTMLElement).click();
      expect(count).to.equal(0);
    });

    it("does not emit sgds-change", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-change", () => count++);
      (el.shadowRoot!.querySelector(".tile") as HTMLElement).click();
      expect(count).to.equal(0);
    });

    it("selection tiles do not emit sgds-click", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox"></sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-click", () => count++);
      (el.shadowRoot!.querySelector(".tile") as HTMLElement).click();
      expect(count).to.equal(0);
    });

    it("emits neither sgds-click nor a native click when disabled", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile disabled></sgds-tile>`);
      let sgdsClicks = 0;
      let clicks = 0;
      el.addEventListener("sgds-click", () => sgdsClicks++);
      el.addEventListener("click", () => clicks++);
      el.click();
      (el.shadowRoot!.querySelector(".tile") as HTMLElement).click();
      expect(sgdsClicks).to.equal(0);
      expect(clicks).to.equal(0);
    });

    it("a disabled selection tile emits no native click", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" disabled></sgds-tile>`);
      let count = 0;
      el.addEventListener("click", () => count++);
      el.click();
      expect(count).to.equal(0);
    });
  });

  describe("clicks from content inside the tile", () => {
    const interactive: Record<string, string> = {
      link: `<a href="#x" id="c">link</a>`,
      button: `<button id="c">button</button>`,
      input: `<input id="c" />`,
      summary: `<details><summary id="c">summary</summary>x</details>`,
      contenteditable: `<div contenteditable="true" id="c">edit</div>`,
      "tabindex 0": `<div tabindex="0" id="c">focusable</div>`
    };
    Object.entries(interactive).forEach(([name, markup]) => {
      it(`does not toggle when a slotted ${name} is clicked`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox"></sgds-tile>`);
        el.insertAdjacentHTML("beforeend", markup);
        (el.querySelector("#c") as HTMLElement).click();
        await el.updateComplete;
        expect(el.checked).to.be.false;
      });
    });

    it("toggles when non-interactive slotted content is clicked", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox"><p id="c">text</p></sgds-tile>`);
      (el.querySelector("#c") as HTMLElement).click();
      await el.updateComplete;
      expect(el.checked).to.be.true;
    });

    it("still toggles when the tile sits inside a link or a focusable container", async () => {
      const wrap = await fixture<HTMLElement>(
        html`<div tabindex="0">
          <a href="#x" @click=${(e: Event) => e.preventDefault()}
            ><sgds-tile variant="checkbox"><span slot="title">T</span></sgds-tile></a
          >
        </div>`
      );
      const el = wrap.querySelector("sgds-tile") as SgdsTile;
      (el.shadowRoot!.querySelector(".tile-info") as HTMLElement).click();
      await el.updateComplete;
      expect(el.checked).to.be.true;
    });

    it("an action tile inside a link still emits sgds-click", async () => {
      const wrap = await fixture<HTMLElement>(
        html`<a href="#x" @click=${(e: Event) => e.preventDefault()}><sgds-tile></sgds-tile></a>`
      );
      const el = wrap.querySelector("sgds-tile") as SgdsTile;
      let count = 0;
      el.addEventListener("sgds-click", () => count++);
      (el.shadowRoot!.querySelector(".tile-info") as HTMLElement).click();
      expect(count).to.equal(1);
    });
  });

  describe("focus events", () => {
    ["none", "checkbox", "radio", "switch"].forEach(variant => {
      it(`${variant} tile emits sgds-focus and sgds-blur`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant}></sgds-tile>`);
        const events: string[] = [];
        el.addEventListener("sgds-focus", () => events.push("focus"));
        el.addEventListener("sgds-blur", () => events.push("blur"));
        el.focus();
        el.blur();
        expect(events).to.deep.equal(["focus", "blur"]);
      });
    });

    it("a disabled tile cannot be focused so emits nothing", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" disabled></sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-focus", () => count++);
      el.focus();
      expect(count).to.equal(0);
    });

    it("focusing slotted content does not emit sgds-focus", async () => {
      const el = await fixture<SgdsTile>(
        html`<sgds-tile variant="checkbox"><a href="#x" id="lnk">link</a></sgds-tile>`
      );
      let count = 0;
      el.addEventListener("sgds-focus", () => count++);
      (el.querySelector("#lnk") as HTMLElement).focus();
      expect(count).to.equal(0);
    });
  });

  describe("click()", () => {
    ["checkbox", "radio", "switch"].forEach(variant => {
      it(`checks a ${variant} tile and emits sgds-change once`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant}></sgds-tile>`);
        let count = 0;
        el.addEventListener("sgds-change", () => count++);
        el.click();
        await el.updateComplete;
        expect(el.checked).to.be.true;
        expect(count).to.equal(1);
      });
    });

    it("emits sgds-click once on an action tile", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-click", () => count++);
      el.click();
      expect(count).to.equal(1);
    });

    it("emits a single native click on the host", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      let count = 0;
      el.addEventListener("click", () => count++);
      el.click();
      expect(count).to.equal(1);
    });

    it("does nothing when disabled", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile variant="checkbox" disabled></sgds-tile>`);
      let count = 0;
      el.addEventListener("sgds-change", () => count++);
      el.addEventListener("click", () => count++);
      el.click();
      await el.updateComplete;
      expect(el.checked).to.be.false;
      expect(count).to.equal(0);
    });
  });

  describe("title heading", () => {
    it("wraps the title slot in an h6", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile><span slot="title">Title</span></sgds-tile>`);
      const heading = el.shadowRoot!.querySelector("h6.tile-title") as HTMLElement;
      expect(heading).to.exist;
      expect(heading.hidden).to.be.false;
      expect(heading.querySelector("slot[name='title']")).to.exist;
    });

    it("hides the heading when there is no title so no empty heading is exposed", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile>Description only</sgds-tile>`);
      expect((el.shadowRoot!.querySelector("h6.tile-title") as HTMLElement).hidden).to.be.true;
    });
  });

  it("host is display block, from the base element styles", async () => {
    const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
    expect(getComputedStyle(el).display).to.equal("block");
  });

  describe("selected style", () => {
    // the test page loads no theme CSS, and an undefined var() drops the whole border shorthand, so the tokens are defined here
    const tokens = html`<style>
      :root {
        --sgds-border-width-1: 1px;
        --sgds-border-width-2: 2px;
        --sgds-primary-border-color-default: rgb(1, 2, 3);
        --sgds-border-color-muted: rgb(9, 9, 9);
        --sgds-border-color-emphasis: rgb(7, 7, 7);
      }
    </style>`;
    const borderColor = (el: SgdsTile) => getComputedStyle(el.shadowRoot!.querySelector(".tile")!).borderTopColor;

    ["checkbox", "radio", "switch"].forEach(variant => {
      it(`a checked ${variant} tile has the primary border colour`, async () => {
        const wrap = await fixture<HTMLElement>(html`<div>${tokens}<sgds-tile variant=${variant}></sgds-tile></div>`);
        const el = wrap.querySelector("sgds-tile") as SgdsTile;
        expect(borderColor(el)).to.equal("rgb(9, 9, 9)");
        el.checked = true;
        await el.updateComplete;
        expect(borderColor(el)).to.equal("rgb(1, 2, 3)");
      });
    });

    it("an action tile shows the selected style when checked is set, and a click does not change it", async () => {
      const wrap = await fixture<HTMLElement>(html`<div>${tokens}<sgds-tile></sgds-tile></div>`);
      const el = wrap.querySelector("sgds-tile") as SgdsTile;
      expect(borderColor(el)).to.equal("rgb(9, 9, 9)");
      el.checked = true;
      await el.updateComplete;
      expect(borderColor(el)).to.equal("rgb(1, 2, 3)");
      el.click();
      await el.updateComplete;
      expect(el.checked).to.be.true;
    });

    it("an action tile never submits a value, even when selected", async () => {
      const form = await fixture<HTMLFormElement>(html`<form><sgds-tile name="t" checked></sgds-tile></form>`);
      expect(new FormData(form).has("t")).to.be.false;
    });

    it("the selected border is 2px and the content does not shift", async () => {
      const wrap = await fixture<HTMLElement>(
        html`<div>
          ${tokens}<style>
            :root {
              --sgds-padding-md: 16px;
            }</style
          ><sgds-tile variant="checkbox"></sgds-tile>
        </div>`
      );
      const el = wrap.querySelector("sgds-tile") as SgdsTile;
      const tile = el.shadowRoot!.querySelector(".tile") as HTMLElement;
      const before = tile.getBoundingClientRect().height;
      const cs = () => getComputedStyle(tile);
      expect(cs().borderTopWidth).to.equal("1px");
      expect(cs().paddingTop).to.equal("16px");
      el.checked = true;
      await el.updateComplete;
      expect(cs().borderTopWidth).to.equal("2px");
      expect(cs().paddingTop).to.equal("15px");
      expect(tile.getBoundingClientRect().height).to.equal(before);
    });

    it("an invalid tile keeps the invalid colour over the selected colour", async () => {
      const wrap = await fixture<HTMLElement>(
        html`<div>
          ${tokens}
          <style>
            :root {
              --sgds-form-danger-border-color-default: rgb(200, 0, 0);
            }
          </style>
          <sgds-tile variant="checkbox" checked hasFeedback></sgds-tile>
        </div>`
      );
      const el = wrap.querySelector("sgds-tile") as SgdsTile;
      el.setInvalid(true);
      await el.updateComplete;
      expect(borderColor(el)).to.equal("rgb(200, 0, 0)");
    });
  });

  describe("aria-pressed on a selected action tile", () => {
    it("is set to true only when a none tile is checked", async () => {
      const el = await fixture<SgdsTile>(html`<sgds-tile></sgds-tile>`);
      const tile = el.shadowRoot!.querySelector(".tile")!;
      expect(tile.hasAttribute("aria-pressed")).to.be.false;
      el.checked = true;
      await el.updateComplete;
      expect(tile.getAttribute("aria-pressed")).to.equal("true");
      el.checked = false;
      await el.updateComplete;
      expect(tile.hasAttribute("aria-pressed")).to.be.false;
    });

    ["checkbox", "radio", "switch"].forEach(variant => {
      it(`${variant} tile uses aria-checked, never aria-pressed`, async () => {
        const el = await fixture<SgdsTile>(html`<sgds-tile variant=${variant} checked></sgds-tile>`);
        const tile = el.shadowRoot!.querySelector(".tile")!;
        expect(tile.hasAttribute("aria-pressed")).to.be.false;
        expect(tile.getAttribute("aria-checked")).to.equal("true");
      });
    });
  });
});
