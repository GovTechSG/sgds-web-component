import { html } from "lit";

const media = html`<sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>`;

const VariantsTemplate = () => html`
  <div style="display: grid; gap: 16px; max-width: 480px">
    <sgds-tile>${media}<span slot="title">None (default)</span>No form element</sgds-tile>
    <sgds-tile variant="checkbox">${media}<span slot="title">Checkbox</span>Select multiple options</sgds-tile>
    <sgds-tile variant="radio">${media}<span slot="title">Radio</span>Select one option</sgds-tile>
    <sgds-tile variant="switch">${media}<span slot="title">Switch</span>Toggle on or off</sgds-tile>
  </div>
`;

export const Variants = {
  render: VariantsTemplate.bind({}),
  name: "Variants",
  args: {},
  parameters: {},
  tags: []
};

const MediaPositionTemplate = () => html`
  <div style="display: grid; gap: 16px; max-width: 480px">
    <sgds-tile variant="checkbox" mediaPosition="start">
      ${media}<span slot="title">Media at start (default)</span>Media on the left of the information
    </sgds-tile>
    <sgds-tile variant="checkbox" mediaPosition="top">
      ${media}<span slot="title">Media at top</span>Media above the information
    </sgds-tile>
  </div>
`;

export const MediaPosition = {
  render: MediaPositionTemplate.bind({}),
  name: "Media position",
  args: {},
  parameters: {},
  tags: []
};

const DisabledTemplate = () => html`
  <div style="display: grid; gap: 16px; max-width: 480px">
    <sgds-tile variant="checkbox" disabled
      >${media}<span slot="title">Disabled checkbox</span>Cannot be changed</sgds-tile
    >
    <sgds-tile variant="radio" disabled checked
      >${media}<span slot="title">Disabled radio</span>Cannot be changed</sgds-tile
    >
    <sgds-tile variant="switch" disabled>${media}<span slot="title">Disabled switch</span>Cannot be changed</sgds-tile>
  </div>
`;

export const Disabled = {
  render: DisabledTemplate.bind({}),
  name: "Disabled",
  args: {},
  parameters: {},
  tags: []
};

const ValidationTemplate = () => html`
  <form
    style="display: grid; gap: 16px; max-width: 480px"
    @submit=${e => {
      e.preventDefault();
      alert(JSON.stringify(Object.fromEntries(new FormData(e.target))));
    }}
  >
    <sgds-tile name="terms" variant="checkbox" required hasFeedback>
      ${media}<span slot="title">Accept terms</span>Required, submit without checking to see the invalid style
    </sgds-tile>
    <sgds-tile name="notify" variant="switch" value="on" required hasFeedback>
      ${media}<span slot="title">Notifications</span>Required switch
    </sgds-tile>
    <div style="display: flex; gap: 8px">
      <sgds-button type="submit">Submit</sgds-button>
      <sgds-button type="reset" variant="outline">Reset</sgds-button>
    </div>
  </form>
`;

export const Validation = {
  render: ValidationTemplate.bind({}),
  name: "Validation",
  args: {},
  parameters: {},
  tags: []
};
