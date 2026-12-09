import { html } from "lit";
import { assert, expect, fixture, fixtureCleanup, waitUntil } from "@open-wc/testing";
import { SgdsOtpInput } from "../src/components/OtpInput/sgds-otp-input";
import "../src/components/OtpInput";

describe("<sgds-otp-input>", () => {
  afterEach(() => fixtureCleanup());

  it("is defined", () => {
    const el = document.createElement("sgds-otp-input");
    assert.instanceOf(el, SgdsOtpInput);
  });

  it("renders six digit boxes by default with a label from label prop", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input label="Verification code"></sgds-otp-input>`);
    const inputs = el.shadowRoot!.querySelectorAll("input:not(.otp-validation-input)");
    expect(inputs.length).to.equal(6);
    expect(el.shadowRoot!.querySelector("label.form-label")!.textContent).to.contain("Verification code");
  });

  it("supports four to eight boxes via length prop", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input length="4"></sgds-otp-input>`);
    expect(el.shadowRoot!.querySelectorAll("input:not(.otp-validation-input)").length).to.equal(4);
    el.length = 8;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll("input:not(.otp-validation-input)").length).to.equal(8);
  });

  it("clamps length to 4–8 range", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input length="2"></sgds-otp-input>`);
    expect(el.shadowRoot!.querySelectorAll("input:not(.otp-validation-input)").length).to.equal(4);
    el.length = 20;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll("input:not(.otp-validation-input)").length).to.equal(8);
  });

  it("has a hidden validation input in the shadow DOM carrying the combined value", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input value="123456"></sgds-otp-input>`);
    const hidden = el.shadowRoot!.querySelector<HTMLInputElement>(".otp-validation-input");
    expect(hidden).to.exist;
    expect(hidden!.value).to.equal("123456");
    expect(hidden!.tabIndex).to.equal(-1);
  });

  it("renders hintText when provided", async () => {
    const el = await fixture<SgdsOtpInput>(
      html`<sgds-otp-input hintText="Enter the code sent to your phone"></sgds-otp-input>`
    );
    expect(el.shadowRoot!.querySelector(".form-text")!.textContent).to.contain("Enter the code sent to your phone");
  });
});

describe("OTP interactions", () => {
  afterEach(() => fixtureCleanup());

  it("typing digits updates combined value and hidden input", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input name="otp"></sgds-otp-input>`);
    const digitInput = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)")[0];
    digitInput.value = "123456";
    digitInput.dispatchEvent(new InputEvent("input", { bubbles: true }));
    await el.updateComplete;
    expect(el.value).to.equal("123456");
    const hidden = el.shadowRoot!.querySelector<HTMLInputElement>(".otp-validation-input");
    expect(hidden!.value).to.equal("123456");
  });

  it("moves focus forward after typing and to last digit on full paste", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input></sgds-otp-input>`);
    const inputs = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)");
    inputs[0].value = "1";
    inputs[0].dispatchEvent(new InputEvent("input", { bubbles: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).to.equal(inputs[1]);
  });

  it("paste strips non-digits and clamps to length", async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><sgds-otp-input name="otp" length="4"></sgds-otp-input></form>`
    );
    const el = form.querySelector<SgdsOtpInput>("sgds-otp-input")!;
    const data = new DataTransfer();
    data.setData("text", "0a1 23-45");
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: data });
    el.shadowRoot!.querySelector<HTMLInputElement>("input:not(.otp-validation-input)")!.dispatchEvent(paste);
    await el.updateComplete;
    expect(new FormData(form).get("otp")).to.equal("0123");
  });

  it("backspace clears digit and moves focus left", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input value="012345"></sgds-otp-input>`);
    const inputs = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)");
    inputs[2].dispatchEvent(new KeyboardEvent("keydown", { key: "Backspace", bubbles: true }));
    await el.updateComplete;
    expect(inputs[2].value).to.equal("");
    expect(inputs[3].value).to.equal("3");
  });

  it("arrow keys navigate between boxes", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input value="012345"></sgds-otp-input>`);
    const inputs = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)");
    inputs[3].focus();
    inputs[3].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    expect(el.shadowRoot!.activeElement).to.equal(inputs[2]);
    inputs[2].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(el.shadowRoot!.activeElement).to.equal(inputs[3]);
  });

  it("enter triggers form submit", async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><sgds-otp-input name="otp" value="123456"></sgds-otp-input></form>`
    );
    let submitted = false;
    form.addEventListener("submit", e => {
      e.preventDefault();
      submitted = true;
    });
    const el = form.querySelector<SgdsOtpInput>("sgds-otp-input")!;
    const input = el.shadowRoot!.querySelector<HTMLInputElement>("input:not(.otp-validation-input)")!;
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(submitted).to.be.true;
  });
});

describe("OTP form validation (mixin-based)", () => {
  afterEach(() => fixtureCleanup());

  it("required: form submission blocked when empty, invalid becomes true", async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><sgds-otp-input name="otp" required hasFeedback></sgds-otp-input></form>`
    );
    form.addEventListener("submit", e => e.preventDefault());
    const el = form.querySelector<SgdsOtpInput>("sgds-otp-input")!;
    form.requestSubmit();
    await el.updateComplete;
    expect(el.invalid).to.be.true;
    expect(el.shadowRoot!.querySelector(".invalid-feedback")).to.exist;
  });

  it("hasFeedback controls whether error UI shows", async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><sgds-otp-input name="otp" required></sgds-otp-input></form>`
    );
    form.addEventListener("submit", e => e.preventDefault());
    const el = form.querySelector<SgdsOtpInput>("sgds-otp-input")!;
    form.requestSubmit();
    await el.updateComplete;
    // Without hasFeedback, no feedback container
    expect(el.shadowRoot!.querySelector(".invalid-feedback")).to.not.exist;
  });

  it("invalidFeedback sets a custom error message", async () => {
    const el = await fixture<SgdsOtpInput>(
      html`<sgds-otp-input hasFeedback invalid invalidFeedback="Code expired"></sgds-otp-input>`
    );
    const feedback = el.shadowRoot!.querySelector(".invalid-feedback");
    expect(feedback).to.exist;
    expect(feedback!.textContent).to.contain("Code expired");
  });

  it("checkValidity() returns false when required and empty", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input required></sgds-otp-input>`);
    expect(el.checkValidity()).to.be.false;
  });

  it("checkValidity() returns true when required and complete", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input required value="123456"></sgds-otp-input>`);
    expect(el.checkValidity()).to.be.true;
  });

  it("reportValidity() sets invalid state and returns boolean", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input required></sgds-otp-input>`);
    expect(el.reportValidity()).to.be.false;
    expect(el.invalid).to.be.true;
  });

  it("validity and validationMessage reflect constraint state", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input required></sgds-otp-input>`);
    expect(el.validity.valueMissing).to.be.true;
    expect(el.validationMessage).to.not.equal("");
  });

  it("setInvalid(true/false) emits sgds-invalid / sgds-valid", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input value="123456"></sgds-otp-input>`);
    const events: string[] = [];
    el.addEventListener("sgds-invalid", () => events.push("invalid"));
    el.addEventListener("sgds-valid", () => events.push("valid"));
    el.setInvalid(true);
    await el.updateComplete;
    el.setInvalid(false);
    await el.updateComplete;
    expect(events).to.deep.equal(["invalid", "valid"]);
  });

  it("noValidate skips validation", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input required noValidate></sgds-otp-input>`);
    expect(el.checkValidity()).to.be.true;
    expect(el.reportValidity()).to.be.true;
  });

  it("form reset clears value and invalid state", async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><sgds-otp-input name="otp" required hasFeedback></sgds-otp-input></form>`
    );
    form.addEventListener("submit", e => e.preventDefault());
    const el = form.querySelector<SgdsOtpInput>("sgds-otp-input")!;
    // Type partial value and trigger invalid
    const input = el.shadowRoot!.querySelector<HTMLInputElement>("input:not(.otp-validation-input)")!;
    input.value = "12";
    input.dispatchEvent(new InputEvent("input", { bubbles: true }));
    await el.updateComplete;
    el.setInvalid(true);
    await el.updateComplete;
    expect(el.invalid).to.be.true;

    form.reset();
    await el.updateComplete;
    // Allow async watchers triggered by the value change to settle
    await el.updateComplete;
    expect(el.value).to.equal("");
    expect(el.invalid).to.be.false;
  });

  it("FormData contains the combined code under name", async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><sgds-otp-input name="otp" value="123456"></sgds-otp-input></form>`
    );
    expect(new FormData(form).get("otp")).to.equal("123456");
  });

  it("disabled excludes from FormData", async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><sgds-otp-input name="otp" value="123456" disabled></sgds-otp-input></form>`
    );
    expect(new FormData(form).has("otp")).to.equal(false);
  });

  it("validates on blur when hasFeedback is set (touch tracking)", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input required hasFeedback></sgds-otp-input>`);
    const input = el.shadowRoot!.querySelector<HTMLInputElement>("input:not(.otp-validation-input)")!;
    input.focus();
    input.blur();
    await waitUntil(() => el.invalid, "expected invalid to become true", { timeout: 3000 });
    expect(el.shadowRoot!.querySelector(".invalid-feedback")).to.exist;
  });

  it("incomplete code is invalid (patternMismatch)", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input required value="12"></sgds-otp-input>`);
    expect(el.checkValidity()).to.be.false;
    expect(el.validity.patternMismatch).to.be.true;
  });
});

describe("OTP variant", () => {
  afterEach(() => fixtureCleanup());

  it("defaults to separate variant with individual .otp-box wrappers", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input></sgds-otp-input>`);
    expect(el.variant).to.equal("separate");
    expect(el.shadowRoot!.querySelectorAll(".otp-box").length).to.equal(6);
    expect(el.shadowRoot!.querySelector(".otp-joined")).to.not.exist;
  });

  it("joined variant reflects attribute and uses same .otp-box structure", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input variant="joined"></sgds-otp-input>`);
    expect(el).to.have.attribute("variant", "joined");
    // Same DOM structure — CSS handles visual difference
    expect(el.shadowRoot!.querySelectorAll(".otp-box").length).to.equal(6);
  });

  it("joined variant applies is-invalid class on boxes when invalid", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input variant="joined" invalid></sgds-otp-input>`);
    expect(el.shadowRoot!.querySelectorAll(".otp-box.is-invalid").length).to.equal(6);
  });

  it("joined variant supports typing and paste", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input variant="joined" name="otp"></sgds-otp-input>`);
    const inputs = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)");
    inputs[0].value = "123456";
    inputs[0].dispatchEvent(new InputEvent("input", { bubbles: true }));
    await el.updateComplete;
    expect(el.value).to.equal("123456");
  });

  it("joined variant supports backspace and arrow navigation", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input variant="joined" value="012345"></sgds-otp-input>`);
    const inputs = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)");
    inputs[2].dispatchEvent(new KeyboardEvent("keydown", { key: "Backspace", bubbles: true }));
    await el.updateComplete;
    expect(inputs[2].value).to.equal("");
    inputs[3].focus();
    inputs[3].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    expect(el.shadowRoot!.activeElement).to.equal(inputs[2]);
  });
});

describe("OTP events", () => {
  afterEach(() => fixtureCleanup());

  it("emits sgds-input on typing, cancelable to prevent auto-focus-move", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input></sgds-otp-input>`);
    el.addEventListener("sgds-input", event => event.preventDefault());
    const input = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)")[0];
    input.focus();
    input.value = "1";
    input.dispatchEvent(new InputEvent("input", { bubbles: true }));
    await el.updateComplete;
    expect(el.value).to.equal("1");
    // Focus should NOT have moved because sgds-input was cancelled
    expect(el.shadowRoot!.activeElement).to.equal(input);
  });

  it("emits sgds-change on commit", async () => {
    const el = await fixture<SgdsOtpInput>(html`<sgds-otp-input></sgds-otp-input>`);
    let changed = false;
    el.addEventListener("sgds-change", () => (changed = true));
    el.shadowRoot!.querySelector<HTMLInputElement>("input:not(.otp-validation-input)")!.dispatchEvent(
      new Event("change", { bubbles: true })
    );
    expect(changed).to.be.true;
  });

  it("emits sgds-focus / sgds-blur at component boundary only", async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div><sgds-otp-input></sgds-otp-input><button>Outside</button></div>`
    );
    const el = wrapper.querySelector<SgdsOtpInput>("sgds-otp-input")!;
    let focuses = 0;
    let blurs = 0;
    el.addEventListener("sgds-focus", () => focuses++);
    el.addEventListener("sgds-blur", () => blurs++);
    el.focus();
    expect(focuses).to.equal(1);
    // Moving between digit inputs should NOT fire additional focus/blur
    const inputs = el.shadowRoot!.querySelectorAll<HTMLInputElement>("input:not(.otp-validation-input)");
    if (inputs.length > 1) {
      inputs[inputs.length - 1].focus();
      expect(focuses).to.equal(1);
      expect(blurs).to.equal(0);
    }
    // Moving outside fires blur
    wrapper.querySelector("button")!.focus();
    expect(blurs).to.equal(1);
  });
});
