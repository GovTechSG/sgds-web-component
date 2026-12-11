import { html } from "lit";

Basic.argTypes = {
  length: {
    name: "Number of digits",
    control: { type: "select" },
    options: [2, 3, 4, 5, 6]
  }
};

const clearValidationStatus = event => {
  event.currentTarget.querySelector("output").textContent = "";
};

const submitCustomValidation = event => {
  event.preventDefault();
  const form = event.currentTarget;
  const field = form.elements.namedItem("code");
  const message =
    field.value.length !== 6
      ? "Enter a 6-digit code."
      : field.value !== "123456"
      ? "The code is incorrect or has expired."
      : "";

  field.invalidFeedback = message;
  field.setInvalid(Boolean(message));
  if (message) field.focus();
  form.querySelector("output").textContent = message ? "" : "Code verified successfully.";
};

const submitValidation = event => {
  event.preventDefault();
  event.currentTarget.querySelector("output").textContent = "Code submitted successfully.";
};

const renderValidation = (custom = false) => html`
  <form
    class="sgds:flex sgds:flex-col sgds:gap-form-2-xl sgds:w-fit"
    @submit=${custom ? submitCustomValidation : submitValidation}
    @reset=${clearValidationStatus}
    @sgds-input=${clearValidationStatus}
    @sgds-invalid=${clearValidationStatus}
  >
    <sgds-otp-input name="code" label="Verification code" required hasFeedback ?noValidate=${custom}></sgds-otp-input>
    <div class="sgds:flex sgds:flex-col sgds:gap-form-lg">
      <sgds-button type="submit" variant="primary" tone="neutral" fullWidth>Verify</sgds-button>
      <sgds-button type="reset" variant="ghost" tone="neutral" fullWidth>Reset</sgds-button>
    </div>
    <output role="status" aria-live="polite"></output>
  </form>
`;

export const Validation = {
  render: () => renderValidation(),
  name: "Validation",
  tags: [],
  parameters: { controls: { disable: true } }
};

export const CustomValidation = {
  render: () => renderValidation(true),
  name: "Custom validation",
  tags: [],
  parameters: { controls: { disable: true } }
};

export const AutoSubmit = {
  render: () => html`
    <form id="auto-submit-form" class="sgds:flex sgds:flex-col sgds:gap-form-2-xl sgds:w-fit">
      <sgds-otp-input id="auto-submit-otp" name="code" label="Verification code" required hasFeedback></sgds-otp-input>
      <sgds-button type="submit" variant="primary" tone="neutral" fullWidth>Verify</sgds-button>
      <output role="status" aria-live="polite"></output>
    </form>
    <script>
      (() => {
        const form = document.querySelector("#auto-submit-form");
        const otp = document.querySelector("#auto-submit-otp");
        if (!form || !otp) return;
        otp.addEventListener("sgds-complete", () => {
          form.requestSubmit();
        });
        form.addEventListener("submit", e => {
          e.preventDefault();
          form.querySelector("output").textContent = "Code submitted: " + otp.value;
        });
      })();
    </script>
  `,
  name: "Auto-submit on complete",
  tags: [],
  parameters: { controls: { disable: true } }
};

export const PrefixOtpInput = {
  render: () => html`
    <sgds-input
      class="sgds:w-fit"
      label="Verification code"
      hintText="Enter the alphanumeric code sent to your phone."
      prefix="GXD-"
      placeholder="A1B2C3"
      name="code"
      pattern="[A-Za-z0-9]{6}"
      maxlength="6"
      required
      hasFeedback
    ></sgds-input>
  `,
  name: "Prefix OTP input",
  tags: [],
  parameters: { controls: { disable: true } }
};

export const Size = {
  render: () => html`
    <div class="sgds:flex sgds:flex-col sgds:gap-xl">
      <sgds-otp-input
        label="Large (default)"
        size="lg"
        hintText="Enter the 6-digit code sent to your phone."
      ></sgds-otp-input>
      <sgds-otp-input label="Medium" size="md" hintText="Enter the 6-digit code sent to your phone."></sgds-otp-input>
    </div>
  `,
  name: "Size",
  tags: [],
  parameters: { controls: { disable: true } }
};
