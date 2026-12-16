import { html } from "lit";

export const Template = args => html`
  <sgds-tile
    variant=${args.variant}
    mediaPosition=${args.mediaPosition}
    ?checked=${args.checked}
    ?disabled=${args.disabled}
    ?required=${args.required}
    ?hasFeedback=${args.hasFeedback}
  >
    <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
    <span slot="title">${args.title}</span>
    ${args.description}
  </sgds-tile>
`;

export const args = {
  variant: "none",
  mediaPosition: "start",
  checked: false,
  disabled: false,
  required: false,
  hasFeedback: false,
  title: "Tile title",
  description: "Tile description"
};

export const parameters = {};

export const play = undefined;
