import { html } from "lit";
import { expect, fixture, elementUpdated } from "@open-wc/testing";
import { SgdsAvatarGroup } from "../src/components";
import "../src/index";

describe("<sgds-avatar-group>", () => {
  it("renders with default props", async () => {
    const el = await fixture<SgdsAvatarGroup>(html`
      <sgds-avatar-group>
        <sgds-avatar variant="initials" initials="A1"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A2"></sgds-avatar>
      </sgds-avatar-group>
    `);
    const wrapper = el.shadowRoot?.querySelector(".avatar-group");
    expect(wrapper).to.exist;
  });

  it("displays all children when 5 or fewer", async () => {
    const el = await fixture<SgdsAvatarGroup>(html`
      <sgds-avatar-group>
        <sgds-avatar variant="initials" initials="A1"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A2"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A3"></sgds-avatar>
      </sgds-avatar-group>
    `);
    const overflow = el.shadowRoot?.querySelector(".avatar-group__overflow");
    expect(overflow).to.not.exist;
  });

  it("displays exactly 5 children when there are 5", async () => {
    const el = await fixture<SgdsAvatarGroup>(html`
      <sgds-avatar-group>
        <sgds-avatar variant="initials" initials="A1"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A2"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A3"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A4"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A5"></sgds-avatar>
      </sgds-avatar-group>
    `);
    const overflow = el.shadowRoot?.querySelector(".avatar-group__overflow");
    expect(overflow).to.not.exist;
  });

  it("shows overflow counter when more than 5 children", async () => {
    const el = await fixture<SgdsAvatarGroup>(html`
      <sgds-avatar-group>
        <sgds-avatar variant="initials" initials="A1"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A2"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A3"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A4"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A5"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A6"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A7"></sgds-avatar>
      </sgds-avatar-group>
    `);
    await elementUpdated(el);
    const overflow = el.shadowRoot?.querySelector(".avatar-group__overflow") as any;
    expect(overflow).to.exist;
    expect(overflow.initials).to.equal("+3");
  });

  it("hides excess children beyond the 5th", async () => {
    const el = await fixture<SgdsAvatarGroup>(html`
      <sgds-avatar-group>
        <sgds-avatar variant="initials" initials="A1"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A2"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A3"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A4"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A5"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A6"></sgds-avatar>
      </sgds-avatar-group>
    `);
    await elementUpdated(el);
    const avatars = el.querySelectorAll("sgds-avatar");
    // With 6 avatars: index 0-3 visible (4 shown), index 4-5 hidden, +2 counter
    expect(avatars[3].style.display).to.not.equal("none");
    expect(avatars[4].style.display).to.equal("none");
    expect(avatars[5].style.display).to.equal("none");
  });

  it("forwards outlined prop to children via slotchange", async () => {
    const el = await fixture<SgdsAvatarGroup>(html`
      <sgds-avatar-group outlined>
        <sgds-avatar variant="initials" initials="A1"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A2"></sgds-avatar>
      </sgds-avatar-group>
    `);
    await elementUpdated(el);
    const avatars = el.querySelectorAll("sgds-avatar");
    expect(avatars[0].outlined).to.be.true;
    expect(avatars[1].outlined).to.be.true;
  });

  it("updates children when outlined prop changes", async () => {
    const el = await fixture<SgdsAvatarGroup>(html`
      <sgds-avatar-group>
        <sgds-avatar variant="initials" initials="A1"></sgds-avatar>
      </sgds-avatar-group>
    `);
    await elementUpdated(el);
    const avatar = el.querySelector("sgds-avatar")!;
    expect(avatar.outlined).to.be.false;

    el.outlined = true;
    await elementUpdated(el);
    expect(avatar.outlined).to.be.true;
  });
});
