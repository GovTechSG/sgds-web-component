import { html } from "lit";

const DotVariantsTemplate = () => html`
  <div style="display: flex; align-items: center; gap: 16px;">
    <sgds-status-dot variant="busy"></sgds-status-dot>
    <sgds-status-dot variant="online"></sgds-status-dot>
    <sgds-status-dot variant="offline"></sgds-status-dot>
    <sgds-status-dot variant="away"></sgds-status-dot>
  </div>
`;

const IconVariantsTemplate = () => html`
  <div style="display: flex; align-items: center; gap: 16px;">
    <sgds-status-dot variant="cross"></sgds-status-dot>
    <sgds-status-dot variant="check"></sgds-status-dot>
    <sgds-status-dot variant="add"></sgds-status-dot>
  </div>
`;

export const DotVariants = {
  render: DotVariantsTemplate.bind({}),
  name: "Dot Variants",
  args: {},
  parameters: {}
};

export const IconVariants = {
  render: IconVariantsTemplate.bind({}),
  name: "Icon Variants",
  args: {},
  parameters: {}
};

export const Busy = {
  render: Template.bind({}),
  name: "Busy",
  args: { variant: "busy" },
  parameters: {}
};

export const Online = {
  render: Template.bind({}),
  name: "Online",
  args: { variant: "online" },
  parameters: {}
};

export const Offline = {
  render: Template.bind({}),
  name: "Offline",
  args: { variant: "offline" },
  parameters: {}
};

export const Away = {
  render: Template.bind({}),
  name: "Away",
  args: { variant: "away" },
  parameters: {}
};

export const Cross = {
  render: Template.bind({}),
  name: "Cross",
  args: { variant: "cross" },
  parameters: {}
};

export const Check = {
  render: Template.bind({}),
  name: "Check",
  args: { variant: "check" },
  parameters: {}
};

export const Add = {
  render: Template.bind({}),
  name: "Add",
  args: { variant: "add" },
  parameters: {}
};
