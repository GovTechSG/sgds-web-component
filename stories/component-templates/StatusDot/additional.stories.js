import { html } from "lit";

const DotTonesTemplate = () => html`
  <div class="sgds:flex sgds:items-center sgds:gap-md">
    <sgds-status-dot tone="danger"></sgds-status-dot>
    <sgds-status-dot tone="success"></sgds-status-dot>
    <sgds-status-dot tone="neutral"></sgds-status-dot>
    <sgds-status-dot tone="warning"></sgds-status-dot>
    <sgds-status-dot tone="accent"></sgds-status-dot>
  </div>
`;

const IconTonesTemplate = () => html`
  <div class="sgds:flex sgds:items-center sgds:gap-md">
    <sgds-status-dot iconName="xcircle-fill" tone="danger"></sgds-status-dot>
    <sgds-status-dot iconName="check-circle-fill" tone="success"></sgds-status-dot>
    <sgds-status-dot iconName="plus-circle-fill" tone="neutral"></sgds-status-dot>
    <sgds-status-dot iconName="exclamation-circle-fill" tone="warning"></sgds-status-dot>
    <sgds-status-dot iconName="info-circle-fill" tone="accent"></sgds-status-dot>
  </div>
`;

export const DotTones = {
  render: DotTonesTemplate.bind({}),
  name: "Dot Tones",
  args: {},
  parameters: {}
};

export const IconTones = {
  render: IconTonesTemplate.bind({}),
  name: "Icon Tones",
  args: {},
  parameters: {}
};

export const Danger = {
  render: Template.bind({}),
  name: "Danger",
  args: { tone: "danger" },
  parameters: {}
};

export const Success = {
  render: Template.bind({}),
  name: "Success",
  args: { tone: "success" },
  parameters: {}
};

export const Neutral = {
  render: Template.bind({}),
  name: "Neutral",
  args: { tone: "neutral" },
  parameters: {}
};

export const Warning = {
  render: Template.bind({}),
  name: "Warning",
  args: { tone: "warning" },
  parameters: {}
};

export const Accent = {
  render: Template.bind({}),
  name: "Accent",
  args: { tone: "accent" },
  parameters: {}
};

const IconExamplesTemplate = () => html`
  <div class="sgds:flex sgds:items-center sgds:gap-md">
    <sgds-status-dot iconName="xcircle-fill" tone="danger"></sgds-status-dot>
    <sgds-status-dot iconName="check-circle-fill" tone="success"></sgds-status-dot>
    <sgds-status-dot iconName="plus-circle-fill" tone="neutral"></sgds-status-dot>
    <sgds-status-dot iconName="exclamation-circle-fill" tone="warning"></sgds-status-dot>
    <sgds-status-dot iconName="info-circle-fill" tone="accent"></sgds-status-dot>
  </div>
`;

export const Icon = {
  render: IconExamplesTemplate.bind({}),
  name: "Icon",
  args: {},
  parameters: {}
};
