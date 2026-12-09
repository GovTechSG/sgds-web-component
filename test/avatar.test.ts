import { html } from "lit";
import { expect, fixture, elementUpdated } from "@open-wc/testing";
import { SgdsAvatar } from "../src/components";
import "../src/index";

describe("<sgds-avatar>", () => {
  // Default rendering
  it("renders with default props (default variant, md size)", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar></sgds-avatar>`);
    expect(el.variant).to.equal("default");
    expect(el.size).to.equal("md");
    expect(el.tone).to.equal("white");
    expect(el.outlined).to.be.false;
    expect(el.disabled).to.be.false;
    expect(el.indicatorPosition).to.equal("top-right");

    const wrapper = el.shadowRoot?.querySelector(".avatar");
    expect(wrapper).to.exist;
  });

  // Variant: default
  it("renders sgds-icon for default variant", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar></sgds-avatar>`);
    const icon = el.shadowRoot?.querySelector(".avatar__icon sgds-icon");
    expect(icon).to.exist;
  });

  // Variant: image
  it("renders an img element for image variant", async () => {
    const el = await fixture<SgdsAvatar>(
      html`<sgds-avatar variant="image" src="https://example.com/photo.jpg" alt="User photo"></sgds-avatar>`
    );
    const img = el.shadowRoot?.querySelector(".avatar__image") as HTMLImageElement;
    expect(img).to.exist;
    expect(img.src).to.include("photo.jpg");
    expect(img.alt).to.equal("User photo");
  });

  // Variant: initials
  it("renders initials text for initials variant", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar variant="initials" initials="AV"></sgds-avatar>`);
    const text = el.shadowRoot?.querySelector(".avatar__initials");
    expect(text).to.exist;
    expect(text?.textContent?.trim()).to.equal("AV");
  });

  it("truncates initials to 2 characters when more are provided", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar variant="initials" initials="CLK"></sgds-avatar>`);
    const text = el.shadowRoot?.querySelector(".avatar__initials");
    expect(text?.textContent?.trim()).to.equal("CL");
  });

  it("renders single character initials as-is", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar variant="initials" initials="A"></sgds-avatar>`);
    const text = el.shadowRoot?.querySelector(".avatar__initials");
    expect(text?.textContent?.trim()).to.equal("A");
  });

  // Size attribute reflection
  describe("size", () => {
    const sizes: Array<"2-xs" | "xs" | "sm" | "md" | "lg"> = ["2-xs", "xs", "sm", "md", "lg"];
    sizes.forEach(size => {
      it(`reflects size="${size}" attribute on host`, async () => {
        const el = await fixture<SgdsAvatar>(html`<sgds-avatar size="${size}"></sgds-avatar>`);
        expect(el.getAttribute("size")).to.equal(size);
      });
    });
  });

  // Color
  describe("tone", () => {
    it("applies green tone class", async () => {
      const el = await fixture<SgdsAvatar>(
        html`<sgds-avatar variant="initials" initials="AV" tone="green"></sgds-avatar>`
      );
      const wrapper = el.shadowRoot?.querySelector(".avatar__wrapper");
      expect(wrapper).to.have.class("avatar-tone-green");
    });

    it("applies blue tone class", async () => {
      const el = await fixture<SgdsAvatar>(
        html`<sgds-avatar variant="initials" initials="AV" tone="blue"></sgds-avatar>`
      );
      const wrapper = el.shadowRoot?.querySelector(".avatar__wrapper");
      expect(wrapper).to.have.class("avatar-tone-blue");
    });

    it("applies white tone class by default", async () => {
      const el = await fixture<SgdsAvatar>(html`<sgds-avatar variant="initials" initials="AV"></sgds-avatar>`);
      const wrapper = el.shadowRoot?.querySelector(".avatar__wrapper");
      expect(wrapper).to.have.class("avatar-tone-white");
    });
  });

  // Outlined
  it("applies outlined class when outlined is true", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar variant="initials" initials="AV" outlined></sgds-avatar>`);
    const wrapper = el.shadowRoot?.querySelector(".avatar__wrapper");
    expect(wrapper).to.have.class("avatar--outlined");
  });

  it("does not apply outlined class by default", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar variant="initials" initials="AV"></sgds-avatar>`);
    const wrapper = el.shadowRoot?.querySelector(".avatar__wrapper");
    expect(wrapper).to.not.have.class("avatar--outlined");
  });

  // Disabled
  it("applies disabled class when disabled is true", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar disabled></sgds-avatar>`);
    const wrapper = el.shadowRoot?.querySelector(".avatar__wrapper");
    expect(wrapper).to.have.class("avatar--disabled");
  });

  // Indicator slot
  describe("indicator slot", () => {
    it("renders an indicator slot", async () => {
      const el = await fixture<SgdsAvatar>(html`<sgds-avatar><span slot="indicator">online</span></sgds-avatar>`);
      const indicatorSlot = el.shadowRoot?.querySelector('slot[name="indicator"]');
      expect(indicatorSlot).to.exist;
    });

    it("positions indicator at top-right by default", async () => {
      const el = await fixture<SgdsAvatar>(html`<sgds-avatar><span slot="indicator">dot</span></sgds-avatar>`);
      const indicatorContainer = el.shadowRoot?.querySelector(".avatar__indicator");
      expect(indicatorContainer).to.have.class("avatar__indicator--top-right");
    });

    it("positions indicator at bottom-right when indicatorPosition is bottom-right", async () => {
      const el = await fixture<SgdsAvatar>(
        html`<sgds-avatar indicatorposition="bottom-right"><span slot="indicator">dot</span></sgds-avatar>`
      );
      const indicatorContainer = el.shadowRoot?.querySelector(".avatar__indicator");
      expect(indicatorContainer).to.have.class("avatar__indicator--bottom-right");
    });
  });

  // Anchor slot
  it("adds clickable class when anchor slot is populated", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar><a slot="anchor" href="#profile"></a></sgds-avatar>`);
    await elementUpdated(el);
    const avatar = el.shadowRoot?.querySelector(".avatar");
    expect(avatar).to.have.class("avatar--clickable");
  });

  it("does not add clickable class without anchor slot", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar></sgds-avatar>`);
    const avatar = el.shadowRoot?.querySelector(".avatar");
    expect(avatar).to.not.have.class("avatar--clickable");
  });

  // Tooltip
  describe("tooltip", () => {
    it("renders sgds-tooltip when tooltipText is set", async () => {
      const el = await fixture<SgdsAvatar>(html`<sgds-avatar tooltiptext="John Doe"></sgds-avatar>`);
      const tooltip = el.shadowRoot?.querySelector("sgds-tooltip");
      expect(tooltip).to.exist;
      expect(tooltip?.getAttribute("content")).to.equal("John Doe");
    });

    it("does not render sgds-tooltip when tooltipText is empty", async () => {
      const el = await fixture<SgdsAvatar>(html`<sgds-avatar></sgds-avatar>`);
      const tooltip = el.shadowRoot?.querySelector("sgds-tooltip");
      expect(tooltip).to.not.exist;
    });

    it("sets tooltip placement to top", async () => {
      const el = await fixture<SgdsAvatar>(html`<sgds-avatar tooltiptext="John Doe"></sgds-avatar>`);
      const tooltip = el.shadowRoot?.querySelector("sgds-tooltip");
      expect(tooltip?.getAttribute("placement")).to.equal("top");
    });
  });

  // Property updates
  it("updates rendering when variant changes", async () => {
    const el = await fixture<SgdsAvatar>(html`<sgds-avatar variant="initials" initials="AB"></sgds-avatar>`);
    expect(el.shadowRoot?.querySelector(".avatar__initials")).to.exist;

    el.variant = "image";
    el.src = "https://example.com/photo.jpg";
    await elementUpdated(el);
    expect(el.shadowRoot?.querySelector(".avatar__image")).to.exist;
  });
});
