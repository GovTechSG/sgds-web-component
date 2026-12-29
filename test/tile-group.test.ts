import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { expect, fixture } from "@open-wc/testing";
import { sendKeys } from "@web/test-runner-commands";
import sinon from "sinon";
import { SgdsTile, SgdsTileGroup } from "../src/components";
import "../src/index";

/** The slotchange of the group fires after its first render */
const settle = async (el: SgdsTileGroup) => {
  await el.updateComplete;
  await new Promise(resolve => setTimeout(resolve));
  await el.updateComplete;
};

const innerTile = (tile: SgdsTile) => tile.shadowRoot!.querySelector(".tile") as HTMLElement;

describe("<sgds-tile-group>", () => {
  afterEach(() => sinon.restore());

  const radioGroup = async (attrs = html``) => {
    const el = await fixture<SgdsTileGroup>(html`
      <sgds-tile-group variant="radio" label="Plan" name="plan">
        <sgds-tile variant="radio" value="a"><span slot="title">A</span></sgds-tile>
        <sgds-tile variant="radio" value="b"><span slot="title">B</span></sgds-tile>
        <sgds-tile variant="radio" value="c"><span slot="title">C</span></sgds-tile>
      </sgds-tile-group>
    `);
    await settle(el);
    return el;
  };
  const tilesOf = (el: SgdsTileGroup) => Array.from(el.querySelectorAll("sgds-tile")) as SgdsTile[];

  describe("structure", () => {
    it("is defined", async () => {
      const el = await radioGroup();
      expect(el).to.be.instanceOf(SgdsTileGroup);
    });

    it("renders the label and hint text above the tiles, and neither when absent", async () => {
      const el = await fixture<SgdsTileGroup>(
        html`<sgds-tile-group variant="radio" label="Plan" hintText="Pick one"
          ><sgds-tile variant="radio" value="a"></sgds-tile
        ></sgds-tile-group>`
      );
      await settle(el);
      const container = el.shadowRoot!.querySelector(".label-hint-container")!;
      expect(container.querySelector(".form-label")!.textContent!.trim()).to.equal("Plan");
      expect(container.querySelector(".form-text")!.textContent!.trim()).to.equal("Pick one");
      const slot = el.shadowRoot!.querySelector("slot.tile-container")!;
      expect(container.compareDocumentPosition(slot) & Node.DOCUMENT_POSITION_FOLLOWING).to.be.ok;

      const bare = await fixture<SgdsTileGroup>(
        html`<sgds-tile-group variant="radio"><sgds-tile variant="radio" value="a"></sgds-tile></sgds-tile-group>`
      );
      await settle(bare);
      expect(bare.shadowRoot!.querySelector(".label-hint-container")).to.be.null;
    });

    it("renders the label as a label element that names the group", async () => {
      const el = await radioGroup();
      const label = el.shadowRoot!.querySelector("label.form-label")!;
      expect(label.textContent!.trim()).to.equal("Plan");
      expect(el.shadowRoot!.querySelector("fieldset")!.getAttribute("aria-labelledby")).to.equal(label.id);
    });

    it("is a radiogroup labelled by its label for radio tiles, and a plain group for checkbox tiles", async () => {
      const radio = await radioGroup();
      const fieldset = radio.shadowRoot!.querySelector("fieldset")!;
      expect(fieldset.getAttribute("role")).to.equal("radiogroup");
      expect(fieldset.getAttribute("aria-labelledby")).to.equal(radio.shadowRoot!.querySelector(".form-label")!.id);

      const checkbox = await fixture<SgdsTileGroup>(
        html`<sgds-tile-group variant="checkbox" label="L"
          ><sgds-tile variant="checkbox" value="a"></sgds-tile
        ></sgds-tile-group>`
      );
      await settle(checkbox);
      expect(checkbox.shadowRoot!.querySelector("fieldset")!.hasAttribute("role")).to.be.false;
    });
  });

  describe("size and stacked", () => {
    const group = async (attrs: { size?: string; stacked?: boolean } = {}) => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" size=${ifDefined(attrs.size)} ?stacked=${attrs.stacked}>
          <sgds-tile variant="checkbox" value="a"><span slot="title">A</span></sgds-tile>
          <sgds-tile variant="checkbox" value="b"><span slot="title">B</span></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      return el;
    };

    it("applies the layout to the tiles once when variant, size and stacked change together", async () => {
      const el = await group();
      const applyLayout = sinon.spy(el as unknown as { _applyLayout: () => void }, "_applyLayout");
      el.variant = "radio";
      el.size = "md";
      el.stacked = true;
      await el.updateComplete;
      expect(applyLayout.callCount).to.equal(1);
      tilesOf(el).forEach(t => {
        expect([t.variant, t.size, t.orientation]).to.deep.equal(["radio", "md", "horizontal"]);
      });
    });

    it("defaults to size lg and not stacked, with the media of every tile above the text", async () => {
      const el = await group();
      expect(el.size).to.equal("lg");
      expect(el.stacked).to.be.false;
      tilesOf(el).forEach(t => {
        expect(t.size).to.equal("lg");
        expect(t.orientation).to.equal("vertical");
      });
    });

    it("stacked puts the media of every tile beside the text", async () => {
      const el = await group({ stacked: true });
      tilesOf(el).forEach(t => expect(t.orientation).to.equal("horizontal"));
    });

    it("the checkbox or radio inside every tile follows the size of the group", async () => {
      for (const variant of ["checkbox", "radio"]) {
        const el = await fixture<SgdsTileGroup>(html`
          <sgds-tile-group variant=${variant} size="md">
            <sgds-tile value="a"></sgds-tile>
            <sgds-tile value="b"></sgds-tile>
          </sgds-tile-group>
        `);
        await settle(el);
        for (const tile of tilesOf(el)) {
          await tile.updateComplete;
          expect(tile.shadowRoot!.querySelector(`sgds-${variant}`)!.getAttribute("size")).to.equal("md");
        }
        el.size = "lg";
        await settle(el);
        for (const tile of tilesOf(el)) {
          await tile.updateComplete;
          expect(tile.shadowRoot!.querySelector(`sgds-${variant}`)!.getAttribute("size")).to.equal("lg");
        }
      }
    });

    it("size md also sets the tile sizing from CSS, so a tile in the group is sized before it is hydrated", async () => {
      // the tokens are not loaded in unit tests, so a token is defined to see the property resolve
      const build = async (size: string) => {
        const el = await fixture<SgdsTileGroup>(html`
          <sgds-tile-group size=${size} style="--sgds-padding-sm: 12px">
            <sgds-tile value="a"></sgds-tile>
          </sgds-tile-group>
        `);
        await settle(el);
        return getComputedStyle(tilesOf(el)[0]).getPropertyValue("--tile-group-padding").trim();
      };
      expect(await build("md")).to.equal("12px");
      expect(await build("lg")).to.equal("");
    });

    it("size md sets the control size from CSS, and size lg sets none", async () => {
      const read = async (size: string) => {
        const el = await fixture<SgdsTileGroup>(html`
          <sgds-tile-group size=${size} style="--sgds-form-control-size-2-xs: 16px; --sgds-dimension-12: 12px">
            <sgds-tile value="a"></sgds-tile>
          </sgds-tile-group>
        `);
        await settle(el);
        const style = getComputedStyle(tilesOf(el)[0]);
        return ["--form-check-input-size", "--checkbox-check-size"].map(n => style.getPropertyValue(n).trim());
      };
      const md = await read("md");
      md.forEach(v => expect(v).to.not.equal(""));
      expect(await read("lg")).to.deep.equal(["", ""]);
    });

    it("size md is applied to every tile", async () => {
      const el = await group({ size: "md" });
      tilesOf(el).forEach(t => expect(t.size).to.equal("md"));
    });

    it("follows changes of size and stacked", async () => {
      const el = await group();
      el.size = "md";
      el.stacked = true;
      await settle(el);
      tilesOf(el).forEach(t => {
        expect(t.size).to.equal("md");
        expect(t.orientation).to.equal("horizontal");
      });
      el.stacked = false;
      await settle(el);
      tilesOf(el).forEach(t => expect(t.orientation).to.equal("vertical"));
    });

    it("the user can't change size or orientation on a tile in the group", async () => {
      const el = await group({ size: "md", stacked: true });
      const tile = tilesOf(el)[0];
      tile.size = "lg";
      tile.orientation = "vertical";
      await tile.updateComplete;
      expect(tile.size).to.equal("md");
      expect(tile.orientation).to.equal("horizontal");
      tile.setAttribute("size", "lg");
      tile.setAttribute("orientation", "vertical");
      await tile.updateComplete;
      expect(tile.size).to.equal("md");
      expect(tile.orientation).to.equal("horizontal");
    });

    it("applies to a tile added later", async () => {
      const el = await group({ size: "md", stacked: true });
      const tile = document.createElement("sgds-tile") as SgdsTile;
      tile.variant = "checkbox";
      tile.value = "c";
      el.appendChild(tile);
      await settle(el);
      expect(tile.size).to.equal("md");
      expect(tile.orientation).to.equal("horizontal");
    });

    it("stacked also sets the horizontal tile layout from CSS, so a tile in the group has it before it is hydrated", async () => {
      const read = async (stacked: boolean) => {
        const el = await group({ stacked });
        return getComputedStyle(tilesOf(el)[0]).getPropertyValue("--tile-group-wrap").trim();
      };
      expect(await read(true)).to.equal("nowrap");
      expect(await read(false)).to.equal("");
    });

    it("lays a tile out as horizontal from the stacked group's CSS alone, as the server renders it before hydration", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" stacked>
          <sgds-tile variant="checkbox" value="a">
            <div slot="media" style="width: 40px; height: 40px"></div>
            <span slot="title">T</span>
            Description
          </sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      // the server renders the default vertical tile, so undo what the group applied after hydration
      const tile = tilesOf(el)[0];
      tile.groupLayout = undefined;
      tile.orientation = "vertical";
      await tile.updateComplete;

      const root = tile.shadowRoot!;
      expect(tile.getAttribute("orientation")).to.equal("vertical");
      const media = tile.querySelector("[slot=media]")!.getBoundingClientRect();
      const info = root.querySelector(".tile-info")!.getBoundingClientRect();
      expect(media.right).to.be.at.most(info.left);
    });

    it("lays the tiles out in a row, and in a column when stacked", async () => {
      const row = await group();
      const [a, b] = tilesOf(row).map(t => t.getBoundingClientRect());
      expect(a.top).to.equal(b.top);
      expect(b.left).to.be.greaterThan(a.left);

      const column = await group({ stacked: true });
      const [c, d] = tilesOf(column).map(t => t.getBoundingClientRect());
      expect(c.left).to.equal(d.left);
      expect(d.top).to.be.greaterThan(c.top);
    });

    it("makes the tiles in a row the same height without changing the layout inside them", async () => {
      const tile = (title: string, description: string) => html`
        <sgds-tile value=${title}>
          <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
          <span slot="title">${title}</span>
          ${description}
        </sgds-tile>
      `;
      const infoOffset = (t: SgdsTile) =>
        t.shadowRoot!.querySelector(".tile-info")!.getBoundingClientRect().top -
        innerTile(t).getBoundingClientRect().top;

      const alone = await fixture<SgdsTileGroup>(
        html`<sgds-tile-group variant="checkbox" style="width: 300px">${tile("Short", "Brief")}</sgds-tile-group>`
      );
      await settle(alone);
      const expectedOffset = infoOffset(tilesOf(alone)[0]);

      const row = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" style="width: 300px">
          ${tile("Short", "Brief")}
          ${tile("Long", "A much longer description that wraps onto several lines in a narrow tile")}
        </sgds-tile-group>
      `);
      await settle(row);
      const [short, long] = tilesOf(row);
      expect(long.getBoundingClientRect().height).to.be.greaterThan(alone.getBoundingClientRect().height);
      expect(innerTile(short).getBoundingClientRect().height).to.equal(innerTile(long).getBoundingClientRect().height);
      expect(innerTile(short).getBoundingClientRect().height).to.equal(long.getBoundingClientRect().height);
      expect(infoOffset(short)).to.equal(expectedOffset);
    });
  });

  describe("variant", () => {
    it("defaults to button, as a tile does, and applies the variant to every tile, whatever the tile sets", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group>
          <sgds-tile variant="radio" value="a"></sgds-tile>
          <sgds-tile variant="switch" value="b"></sgds-tile>
          <sgds-tile value="c"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      expect(el.variant).to.equal("button");
      tilesOf(el).forEach(t => expect(t.variant).to.equal("button"));
    });

    ["button", "checkbox", "radio", "switch"].forEach(variant => {
      it(`applies variant ${variant} to every tile and the user can't change it on a tile`, async () => {
        const el = await fixture<SgdsTileGroup>(html`
          <sgds-tile-group variant=${variant}>
            <sgds-tile value="a"></sgds-tile>
            <sgds-tile value="b"></sgds-tile>
          </sgds-tile-group>
        `);
        await settle(el);
        tilesOf(el).forEach(t => expect(t.variant).to.equal(variant));
        const tile = tilesOf(el)[0];
        tile.variant = variant === "button" ? "radio" : "button";
        await tile.updateComplete;
        expect(tile.variant).to.equal(variant);
      });
    });

    it("a tile outside a group keeps its own variant, size and orientation, and a tile taken out of a group is free again", async () => {
      const solo = await fixture<SgdsTile>(
        html`<sgds-tile variant="switch" size="md" orientation="vertical" checked></sgds-tile>`
      );
      expect([solo.variant, solo.size, solo.orientation, solo.checked]).to.deep.equal([
        "switch",
        "md",
        "vertical",
        true
      ]);
      solo.size = "lg";
      solo.orientation = "horizontal";
      solo.variant = "radio";
      await solo.updateComplete;
      expect([solo.variant, solo.size, solo.orientation]).to.deep.equal(["radio", "lg", "horizontal"]);

      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" size="md" stacked>
          <sgds-tile value="a"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      const tile = tilesOf(el)[0];
      tile.remove();
      document.body.appendChild(tile);
      tile.size = "lg";
      tile.orientation = "vertical";
      tile.variant = "button";
      await tile.updateComplete;
      expect([tile.variant, tile.size, tile.orientation]).to.deep.equal(["button", "lg", "vertical"]);
      tile.remove();
    });

    it("follows a change of variant", async () => {
      const el = await radioGroup();
      el.variant = "switch";
      await settle(el);
      tilesOf(el).forEach(t => expect(t.variant).to.equal("switch"));
    });

    it("a radio group keeps one value when the variant changes from checkbox", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" value="a;b">
          <sgds-tile value="a"></sgds-tile>
          <sgds-tile value="b"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      el.variant = "radio";
      await settle(el);
      expect(el.value).to.equal("a");
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([true, false]);
    });

    it("a switch group tracks its value, submits nothing, is never invalid and ignores required", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="switch" name="s" required hasFeedback>
            <sgds-tile value="a"></sgds-tile>
            <sgds-tile value="b"></sgds-tile>
          </sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group")!;
      await settle(el);
      expect(form.reportValidity()).to.be.true;
      expect(el.invalid).to.be.false;
      innerTile(tilesOf(el)[0]).click();
      innerTile(tilesOf(el)[1]).click();
      await settle(el);
      expect(el.value).to.equal("a;b");
      expect(new FormData(form).has("s")).to.be.false;
      innerTile(tilesOf(el)[0]).click();
      await settle(el);
      expect(el.value).to.equal("b");
    });

    it("a button group holds action tiles: no value, no validation, tiles keep their checked style", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="button" name="n" required>
            <sgds-tile checked></sgds-tile>
            <sgds-tile></sgds-tile>
          </sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group")!;
      await settle(el);
      expect(form.reportValidity()).to.be.true;
      expect(el.value).to.equal("");
      expect(new FormData(form).has("n")).to.be.false;
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([true, false]);
      let clicks = 0;
      el.addEventListener("click", () => clicks++);
      innerTile(tilesOf(el)[1]).click();
      expect(clicks).to.equal(1);
    });
  });

  describe("unsupported tiles", () => {
    it("unsets required on a tile and logs an error", async () => {
      const error = sinon.stub(console, "error");
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox"
          ><sgds-tile variant="checkbox" value="a" required></sgds-tile
        ></sgds-tile-group>
      `);
      await settle(el);
      expect(tilesOf(el)[0].required).to.be.false;
      expect(error.called).to.be.true;
    });

    it("ignores slotted elements that are not tiles", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="radio"
          ><p id="p">text</p>
          <sgds-tile variant="radio" value="a"></sgds-tile
        ></sgds-tile-group>
      `);
      await settle(el);
      expect(el.querySelector("#p")).to.exist;
    });
  });

  describe("value", () => {
    it("a radio group selects the tile with its value", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="radio" value="b">
          <sgds-tile variant="radio" value="a"></sgds-tile>
          <sgds-tile variant="radio" value="b"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([false, true]);
    });

    it("a checkbox group checks every tile whose value is in the semi-colon list", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" value="a;c">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
          <sgds-tile variant="checkbox" value="c"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([true, false, true]);
    });

    it("does not treat a value that is part of another value as selected", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" value="abc">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="abc"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([false, true]);
    });

    it("takes its initial value from the checked tiles when it has none", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox">
          <sgds-tile variant="checkbox" value="a" checked></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
          <sgds-tile variant="checkbox" value="c" checked></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      expect(el.value).to.equal("a;c");
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([true, false, true]);
    });

    it("updates the tiles when value is set programmatically, without emitting sgds-change", async () => {
      const el = await radioGroup();
      let count = 0;
      el.addEventListener("sgds-change", () => count++);
      el.value = "c";
      await settle(el);
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([false, false, true]);
      expect(count).to.equal(0);
    });
  });

  describe("user interaction", () => {
    it("selecting a radio tile sets the value, unchecks the others and emits one sgds-change with the value", async () => {
      const el = await radioGroup();
      const events: string[] = [];
      el.addEventListener("sgds-change", (e: Event) => events.push((e as CustomEvent).detail.value));
      tilesOf(el)[0].click();
      tilesOf(el)[1].click();
      await settle(el);
      expect(el.value).to.equal("b");
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([false, true, false]);
      expect(events).to.deep.equal(["a", "b"]);
    });

    it("the group's sgds-change replaces the tile's, so listeners on the group get one event", async () => {
      const el = await radioGroup();
      let count = 0;
      el.addEventListener("sgds-change", () => count++);
      document.body.addEventListener("sgds-change", () => count++, { once: true });
      tilesOf(el)[0].click();
      expect(count).to.equal(2); // the group's own event, heard on the group and again on body
    });

    it("a checkbox group adds and removes values", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      const [a, b] = tilesOf(el);
      b.click();
      a.click();
      await settle(el);
      expect(el.value).to.equal("b;a");
      b.click();
      await settle(el);
      expect(el.value).to.equal("a");
    });

    it("unchecking a tile keeps another tile whose value contains it", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" value="a;ab">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="ab"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      tilesOf(el)[0].click();
      await settle(el);
      expect(el.value).to.equal("ab");
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([false, true]);
    });

    it("FormData holds the group value under the group name, and the tiles submit nothing", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="checkbox" name="plans">
            <sgds-tile variant="checkbox" value="a"></sgds-tile>
            <sgds-tile variant="checkbox" value="b"></sgds-tile>
          </sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group") as SgdsTileGroup;
      await settle(el);
      tilesOf(el).forEach(t => t.click());
      await settle(el);
      const data = new FormData(form);
      expect(data.get("plans")).to.equal("a;b");
      expect(Array.from(data.keys())).to.deep.equal(["plans"]);
    });

    it("form reset restores the initial value", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="radio" name="plan" value="a">
            <sgds-tile variant="radio" value="a"></sgds-tile>
            <sgds-tile variant="radio" value="b"></sgds-tile>
          </sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group") as SgdsTileGroup;
      await settle(el);
      tilesOf(el)[1].click();
      await settle(el);
      expect(el.value).to.equal("b");
      form.reset();
      await settle(el);
      expect(el.value).to.equal("a");
      expect(tilesOf(el).map(t => t.checked)).to.deep.equal([true, false]);
    });
  });

  describe("keyboard", () => {
    it("a radio group has a single tab stop, the selected tile, or the first tile when none is selected", async () => {
      const el = await radioGroup();
      expect(tilesOf(el).map(t => innerTile(t).tabIndex)).to.deep.equal([0, -1, -1]);
      tilesOf(el)[2].click();
      await settle(el);
      expect(tilesOf(el).map(t => innerTile(t).tabIndex)).to.deep.equal([-1, -1, 0]);
    });

    it("Tab enters a radio group once and Shift+Tab leaves it backwards, on the selected tile", async () => {
      const el = await radioGroup();
      tilesOf(el)[1].click();
      await settle(el);
      const before = document.createElement("button");
      const after = document.createElement("button");
      el.before(before);
      el.after(after);
      before.focus();
      await sendKeys({ press: "Tab" });
      expect(document.activeElement).to.equal(tilesOf(el)[1]);
      await sendKeys({ press: "Tab" });
      expect(document.activeElement).to.equal(after);
      await sendKeys({ press: "Shift+Tab" });
      expect(document.activeElement).to.equal(tilesOf(el)[1]);
      await sendKeys({ press: "Shift+Tab" });
      expect(document.activeElement).to.equal(before);
      before.remove();
      after.remove();
    });

    it("a checkbox group keeps every tile tabbable", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      expect(tilesOf(el).map(t => innerTile(t).tabIndex)).to.deep.equal([0, 0]);
    });

    it("arrow keys move the selection through a radio group and wrap around", async () => {
      const el = await radioGroup();
      tilesOf(el)[0].focus();
      await sendKeys({ press: "ArrowDown" });
      await settle(el);
      expect(el.value).to.equal("b");
      expect(el.shadowRoot!.querySelector("slot")).to.exist;
      await sendKeys({ press: "ArrowRight" });
      await sendKeys({ press: "ArrowRight" });
      await settle(el);
      expect(el.value).to.equal("a");
      await sendKeys({ press: "ArrowUp" });
      await settle(el);
      expect(el.value).to.equal("c");
    });

    it("arrow keys skip disabled tiles", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="radio">
          <sgds-tile variant="radio" value="a"></sgds-tile>
          <sgds-tile variant="radio" value="b" disabled></sgds-tile>
          <sgds-tile variant="radio" value="c"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      tilesOf(el)[0].focus();
      await sendKeys({ press: "ArrowDown" });
      await settle(el);
      expect(el.value).to.equal("c");
    });

    it("arrow keys do nothing in a checkbox group", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      tilesOf(el)[0].focus();
      await sendKeys({ press: "ArrowDown" });
      await settle(el);
      expect(el.value).to.equal("");
    });
  });

  describe("validation", () => {
    ["radio", "checkbox"].forEach(variant => {
      it(`a required ${variant} group is invalid until a tile is selected`, async () => {
        const el = await fixture<SgdsTileGroup>(html`
          <sgds-tile-group variant=${variant} required>
            <sgds-tile variant=${variant} value="a"></sgds-tile>
            <sgds-tile variant=${variant} value="b"></sgds-tile>
          </sgds-tile-group>
        `);
        await settle(el);
        expect(el.checkValidity()).to.be.false;
        expect(el.validity.valueMissing).to.be.true;
        tilesOf(el)[0].click();
        await settle(el);
        expect(el.checkValidity()).to.be.true;
      });
    });

    it("a checkbox group is valid again only while at least one tile is checked", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" required value="a">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      expect(el.checkValidity()).to.be.true;
      tilesOf(el)[0].click();
      await settle(el);
      expect(el.checkValidity()).to.be.false;
    });

    it("noValidate skips validation", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="radio" required noValidate
          ><sgds-tile variant="radio" value="a"></sgds-tile
        ></sgds-tile-group>
      `);
      await settle(el);
      expect(el.checkValidity()).to.be.true;
    });

    it("reportValidity of the form shows the error message below the tiles and marks the tiles invalid", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="radio" required hasFeedback invalidFeedback="Pick a plan">
            <sgds-tile variant="radio" value="a"></sgds-tile>
            <sgds-tile variant="radio" value="b"></sgds-tile>
          </sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group") as SgdsTileGroup;
      await settle(el);
      expect(form.reportValidity()).to.be.false;
      await settle(el);
      expect(el.invalid).to.be.true;
      const feedback = el.shadowRoot!.querySelector(".invalid-feedback")!;
      expect(feedback.textContent!.trim()).to.equal("Pick a plan");
      const slot = el.shadowRoot!.querySelector("slot.tile-container")!;
      const container = el.shadowRoot!.querySelector(".invalid-feedback-container")!;
      expect(slot.compareDocumentPosition(container) & Node.DOCUMENT_POSITION_FOLLOWING).to.be.ok;
      tilesOf(el).forEach(t => expect(t.invalid).to.be.true);
      expect(el.shadowRoot!.querySelector("fieldset")!.getAttribute("aria-invalid")).to.equal("true");
    });

    it("falls back to the browser's message when there is no invalidFeedback", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="radio" required hasFeedback
            ><sgds-tile variant="radio" value="a"></sgds-tile
          ></sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group") as SgdsTileGroup;
      await settle(el);
      form.reportValidity();
      await settle(el);
      expect(el.shadowRoot!.querySelector(".invalid-feedback")!.textContent!.trim()).to.not.be.empty;
    });

    it("shows no error message without hasFeedback", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="radio" required><sgds-tile variant="radio" value="a"></sgds-tile></sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group") as SgdsTileGroup;
      await settle(el);
      form.reportValidity();
      await settle(el);
      expect(el.invalid).to.be.true;
      expect(el.shadowRoot!.querySelector(".invalid-feedback")).to.be.null;
    });

    it("selecting a tile clears the invalid state of the group and its tiles", async () => {
      const form = await fixture<HTMLFormElement>(html`
        <form>
          <sgds-tile-group variant="radio" required hasFeedback>
            <sgds-tile variant="radio" value="a"></sgds-tile>
          </sgds-tile-group>
        </form>
      `);
      const el = form.querySelector("sgds-tile-group") as SgdsTileGroup;
      await settle(el);
      form.reportValidity();
      await settle(el);
      tilesOf(el)[0].click();
      await settle(el);
      expect(el.invalid).to.be.false;
      expect(tilesOf(el)[0].invalid).to.be.false;
      expect(el.shadowRoot!.querySelector(".invalid-feedback")).to.be.null;
    });

    it("becomes invalid when focus leaves the group with nothing selected, but not while moving between tiles", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" required hasFeedback>
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      tilesOf(el)[0].focus();
      await sendKeys({ press: "Tab" });
      await settle(el);
      expect(el.invalid).to.be.false;
      (document.activeElement as HTMLElement).blur();
      await settle(el);
      expect(el.invalid).to.be.true;
    });

    it("supports custom validation with noValidate and setInvalid", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" noValidate hasFeedback invalidFeedback="Custom error">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      const events: string[] = [];
      el.addEventListener("sgds-invalid", () => events.push("invalid"));
      el.addEventListener("sgds-valid", () => events.push("valid"));
      el.setInvalid(true);
      await settle(el);
      expect(el.invalid).to.be.true;
      expect(el.shadowRoot!.querySelector(".invalid-feedback")!.textContent!.trim()).to.equal("Custom error");
      tilesOf(el).forEach(t => expect(t.invalid).to.be.true);
      el.setInvalid(false);
      await settle(el);
      expect(el.shadowRoot!.querySelector(".invalid-feedback")).to.be.null;
      tilesOf(el).forEach(t => expect(t.invalid).to.be.false);
      expect(events).to.deep.equal(["invalid", "valid"]);
    });

    it("keeps the invalid style on every tile while a custom rule stays unmet (needs exactly 2 checked)", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox" noValidate hasFeedback>
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b"></sgds-tile>
          <sgds-tile variant="checkbox" value="c"></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      const rule = () => {
        const count = el.value ? el.value.split(";").length : 0;
        el.setInvalid(count !== 2);
        el.invalidFeedback = `chose ${count}`;
      };
      el.addEventListener("sgds-change", rule);
      const click = async (i: number) => {
        (tilesOf(el)[i].shadowRoot!.querySelector(".tile") as HTMLElement).click();
        await settle(el);
      };
      const allInvalid = (expected: boolean) =>
        tilesOf(el).forEach(t => expect(t.invalid, `tile ${t.value}`).to.equal(expected));

      rule(); // submit with nothing checked
      await settle(el);
      allInvalid(true);
      await click(0); // 1 checked, the rule is still unmet
      expect(el.invalid).to.be.true;
      allInvalid(true);
      await click(0); // back to 0 checked
      expect(el.invalid).to.be.true;
      allInvalid(true);
      rule(); // submit again
      await settle(el);
      allInvalid(true);
      await click(0);
      await click(1); // 2 checked, the rule is met
      expect(el.invalid).to.be.false;
      allInvalid(false);
    });

    it("the group's hasFeedback overrides the tiles'", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="radio" hasFeedback><sgds-tile variant="radio" value="a"></sgds-tile></sgds-tile-group>
      `);
      await settle(el);
      expect(tilesOf(el)[0].hasFeedback).to.be.true;
      el.hasFeedback = false;
      await settle(el);
      expect(tilesOf(el)[0].hasFeedback).to.be.false;
    });
  });

  describe("disabled", () => {
    it("disables its tiles, and enables again only the tiles it disabled", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="checkbox">
          <sgds-tile variant="checkbox" value="a"></sgds-tile>
          <sgds-tile variant="checkbox" value="b" disabled></sgds-tile>
        </sgds-tile-group>
      `);
      await settle(el);
      el.disabled = true;
      await settle(el);
      expect(tilesOf(el).map(t => t.disabled)).to.deep.equal([true, true]);
      el.disabled = false;
      await settle(el);
      expect(tilesOf(el).map(t => t.disabled)).to.deep.equal([false, true]);
    });

    it("a disabled group is always valid", async () => {
      const el = await fixture<SgdsTileGroup>(html`
        <sgds-tile-group variant="radio" required disabled
          ><sgds-tile variant="radio" value="a"></sgds-tile
        ></sgds-tile-group>
      `);
      await settle(el);
      el.disabled = true;
      await settle(el);
      expect(el.invalid).to.be.false;
    });
  });
});
