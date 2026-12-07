import { html } from "lit";

const DotIndicatorsTemplate = () => html`
  <div style="display: flex; align-items: center; gap: 16px;">
    <sgds-status-dot indicator="busy"></sgds-status-dot>
    <sgds-status-dot indicator="online"></sgds-status-dot>
    <sgds-status-dot indicator="offline"></sgds-status-dot>
    <sgds-status-dot indicator="away"></sgds-status-dot>
  </div>
`;

const IconIndicatorsTemplate = () => html`
  <div style="display: flex; align-items: center; gap: 16px;">
    <sgds-status-dot indicator="cross"></sgds-status-dot>
    <sgds-status-dot indicator="check"></sgds-status-dot>
    <sgds-status-dot indicator="add"></sgds-status-dot>
  </div>
`;

export const DotIndicators = {
  render: DotIndicatorsTemplate.bind({}),
  name: "Dot Indicators",
  args: {},
  parameters: {}
};

export const IconIndicators = {
  render: IconIndicatorsTemplate.bind({}),
  name: "Icon Indicators",
  args: {},
  parameters: {}
};

export const Busy = {
  render: Template.bind({}),
  name: "Busy",
  args: { indicator: "busy" },
  parameters: {}
};

export const Online = {
  render: Template.bind({}),
  name: "Online",
  args: { indicator: "online" },
  parameters: {}
};

export const Offline = {
  render: Template.bind({}),
  name: "Offline",
  args: { indicator: "offline" },
  parameters: {}
};

export const Away = {
  render: Template.bind({}),
  name: "Away",
  args: { indicator: "away" },
  parameters: {}
};

export const Cross = {
  render: Template.bind({}),
  name: "Cross",
  args: { indicator: "cross" },
  parameters: {}
};

export const Check = {
  render: Template.bind({}),
  name: "Check",
  args: { indicator: "check" },
  parameters: {}
};

export const Add = {
  render: Template.bind({}),
  name: "Add",
  args: { indicator: "add" },
  parameters: {}
};
