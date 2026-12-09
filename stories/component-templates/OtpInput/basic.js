import { html } from "lit";

export const Template = args => html`
  <sgds-otp-input
    .length=${args.length}
    .value=${args.value}
    label=${args.label}
    hintText=${args.hintText}
    ?required=${args.required}
    ?invalid=${args.invalid}
    ?hasFeedback=${args.hasFeedback}
    ?disabled=${args.disabled}
    invalidFeedback=${args.invalidFeedback}
    size=${args.size}
    variant=${args.variant}
  ></sgds-otp-input>
`;

export const args = {
  length: 6,
  value: "",
  label: "Verification code",
  hintText: "Enter the 6-digit code sent to your phone.",
  required: false,
  invalid: false,
  hasFeedback: false,
  disabled: false,
  invalidFeedback: "",
  size: "lg",
  variant: "separate"
};
export const parameters = {};
export const play = undefined;
