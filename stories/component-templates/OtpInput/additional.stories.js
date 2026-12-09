import { html } from "lit";

Basic.argTypes = {
  length: {
    name: "Number of digits",
    control: { type: "select" },
    options: [4, 5, 6, 7, 8]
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
  tags: ["!dev"],
  parameters: { controls: { disable: true } }
};

export const CustomValidation = {
  render: () => renderValidation(true),
  name: "Custom validation",
  tags: ["!dev"],
  parameters: { controls: { disable: true } }
};

export const Variant = {
  render: () => html`
    <div class="sgds:flex sgds:flex-col sgds:gap-xl">
      <sgds-otp-input label="Separate (default)" variant="separate"></sgds-otp-input>
      <sgds-otp-input label="Joined" variant="joined"></sgds-otp-input>
    </div>
  `,
  name: "Variant",
  tags: ["!dev"],
  parameters: { controls: { disable: true } }
};

export const Size = {
  render: () => html`
    <div class="sgds:flex sgds:flex-col sgds:gap-xl">
      <sgds-otp-input
        label="Separate — Large (default)"
        size="lg"
        hintText="Enter the 6-digit code sent to your phone."
      ></sgds-otp-input>
      <sgds-otp-input
        label="Separate — Medium"
        size="md"
        hintText="Enter the 6-digit code sent to your phone."
      ></sgds-otp-input>
      <sgds-otp-input
        label="Joined — Large (default)"
        size="lg"
        variant="joined"
        hintText="Enter the 6-digit code sent to your phone."
      ></sgds-otp-input>
      <sgds-otp-input
        label="Joined — Medium"
        size="md"
        variant="joined"
        hintText="Enter the 6-digit code sent to your phone."
      ></sgds-otp-input>
    </div>
  `,
  name: "Size",
  tags: ["!dev"],
  parameters: { controls: { disable: true } }
};
