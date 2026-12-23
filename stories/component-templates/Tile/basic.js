import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

/** The default story is a tile group. The group sets the `variant`, `size` and `mediaPosition` of its tiles. */
export const Template = ({
  variant,
  label,
  hintText,
  name,
  value,
  size,
  orientation,
  disabled,
  required,
  noValidate,
  hasFeedback,
  invalidFeedback
}) => {
  return html`
    <sgds-tile-group
      variant=${ifDefined(variant)}
      label=${ifDefined(label)}
      hintText=${ifDefined(hintText)}
      name=${ifDefined(name)}
      value=${ifDefined(value)}
      size=${ifDefined(size)}
      orientation=${ifDefined(orientation)}
      invalidFeedback=${ifDefined(invalidFeedback)}
      ?disabled=${disabled}
      ?required=${required}
      ?noValidate=${noValidate}
      ?hasFeedback=${hasFeedback}
    >
      <sgds-tile value="support">
        <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
        <span slot="title">Support</span>
        Round the clock help
      </sgds-tile>
      <sgds-tile value="backup">
        <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
        <span slot="title">Backup</span>
        Daily backups
      </sgds-tile>
      <sgds-tile value="analytics">
        <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
        <span slot="title">Analytics</span>
        Usage reports
      </sgds-tile>
    </sgds-tile-group>
  `;
};

export const args = {
  variant: "checkbox",
  label: "Choose add-ons",
  hintText: "Select all that apply",
  name: "addons",
  size: "lg",
  orientation: "vertical",
  disabled: false,
  required: false,
  noValidate: false,
  hasFeedback: false,
  invalidFeedback: "Please select at least one add-on"
};

export const parameters = {};

export const play = undefined;
