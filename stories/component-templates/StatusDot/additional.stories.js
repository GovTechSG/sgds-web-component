import { html } from "lit";

const TonesTemplate = () => html`
  <div class="sgds:flex sgds:items-center sgds:gap-md">
    <sgds-status-dot tone="danger"></sgds-status-dot>
    <sgds-status-dot tone="success"></sgds-status-dot>
    <sgds-status-dot tone="neutral"></sgds-status-dot>
    <sgds-status-dot tone="warning"></sgds-status-dot>
    <sgds-status-dot tone="accent"></sgds-status-dot>
  </div>
`;

const IconTemplate = () => html`
  <div class="sgds:flex sgds:items-center sgds:gap-md">
    <sgds-status-dot iconName="xcircle-fill" tone="danger"></sgds-status-dot>
    <sgds-status-dot iconName="check-circle-fill" tone="success"></sgds-status-dot>
    <sgds-status-dot iconName="plus-circle-fill" tone="neutral"></sgds-status-dot>
    <sgds-status-dot iconName="exclamation-circle-fill" tone="warning"></sgds-status-dot>
    <sgds-status-dot iconName="info-circle-fill" tone="accent"></sgds-status-dot>
  </div>
`;

export const Tones = {
  render: TonesTemplate.bind({}),
  name: "Tones",
  args: {},
  parameters: {}
};

export const Icon = {
  render: IconTemplate.bind({}),
  name: "Icon",
  args: {},
  parameters: {}
};
