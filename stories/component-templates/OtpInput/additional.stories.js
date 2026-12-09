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
    class="sgds:flex sgds:flex-col sgds:gap-md sgds:min-w-0"
    @submit=${custom ? submitCustomValidation : submitValidation}
    @reset=${clearValidationStatus}
    @sgds-input=${clearValidationStatus}
    @sgds-invalid=${clearValidationStatus}
  >
    <sgds-otp-input name="code" label="Verification code" required hasFeedback ?noValidate=${custom}></sgds-otp-input>
    <div class="sgds:flex sgds:gap-sm">
      <sgds-button type="submit">Verify</sgds-button>
      <sgds-button type="reset" variant="ghost">Reset</sgds-button>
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
  tags: ["!dev"],
  parameters: { controls: { disable: true } }
};
