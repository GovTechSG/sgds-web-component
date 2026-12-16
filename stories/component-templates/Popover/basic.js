import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

export const Template = ({ placement, trigger }) => {
  return html`
    <sgds-popover placement=${ifDefined(placement)} trigger=${ifDefined(trigger)}>
      <sgds-button slot="trigger">Open Popover</sgds-button>
      <span slot="title">Popover Title</span>
      <p>This is the popover content with <strong>rich HTML</strong> support.</p>
      <div slot="footer">
        <sgds-button size="sm" variant="outline" tone="neutral">Cancel</sgds-button>
        <sgds-button size="sm" tone="neutral">Confirm</sgds-button>
      </div>
    </sgds-popover>
  `;
};

export const args = {
  placement: "bottom",
  trigger: "click"
};

export const parameters = {
  layout: "centered"
};

export const play = undefined;
