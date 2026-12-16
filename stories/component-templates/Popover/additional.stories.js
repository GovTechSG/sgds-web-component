import { html } from "lit";

const PlacementTemplate = () => {
  const placements = ["top", "bottom", "left", "right"];
  return html`
    <div style="display: flex; gap: 24px; flex-wrap: wrap; padding: 80px;">
      ${placements.map(
        p => html`
          <sgds-popover placement="${p}">
            <sgds-button slot="trigger">${p}</sgds-button>
            <span slot="title">${p} Popover</span>
            <p>Popover placed on ${p}.</p>
          </sgds-popover>
        `
      )}
    </div>
  `;
};

const TriggerTemplate = () => {
  const triggers = ["click", "hover", "focus", "hover focus"];
  return html`
    <div style="display: flex; gap: 24px; flex-wrap: wrap; padding: 80px;">
      ${triggers.map(
        t => html`
          <sgds-popover trigger="${t}">
            <sgds-button slot="trigger">${t}</sgds-button>
            <span slot="title">${t} trigger</span>
            <p>This popover uses <strong>${t}</strong> trigger.</p>
          </sgds-popover>
        `
      )}
    </div>
  `;
};

const WithFooterTemplate = () => {
  return html`
    <div style="padding: 80px;">
      <sgds-popover>
        <sgds-button slot="trigger">Confirm Action</sgds-button>
        <span slot="title">Are you sure?</span>
        <p>This action cannot be undone. Please confirm to proceed.</p>
        <div slot="footer">
          <sgds-button size="sm" variant="outline" tone="neutral">Cancel</sgds-button>
          <sgds-button size="sm" tone="neutral">Confirm</sgds-button>
        </div>
      </sgds-popover>
    </div>
  `;
};

export const Placement = {
  render: PlacementTemplate.bind({}),
  name: "Placement",
  args: {},
  parameters: {}
};

export const Trigger = {
  render: TriggerTemplate.bind({}),
  name: "Trigger",
  args: {},
  parameters: {}
};

export const WithFooter = {
  render: WithFooterTemplate.bind({}),
  name: "With Footer",
  args: {},
  parameters: {}
};
