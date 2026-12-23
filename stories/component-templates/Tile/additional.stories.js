import { html } from "lit";

const media = html`<sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>`;

const ActionTileTemplate = () => html`
  <div style="display: grid; gap: 16px; max-width: 480px">
    <sgds-tile
      @sgds-click=${e => {
        // the tile never changes `checked` by itself on an action tile, the consumer decides
        e.target.checked = !e.target.checked;
      }}
    >
      ${media}<span slot="title">Click to select</span>Toggles the selected style from sgds-click
    </sgds-tile>
    <sgds-tile @sgds-click=${() => alert("sgds-click")}>
      ${media}<span slot="title">Run an action</span>Shows an alert from sgds-click
    </sgds-tile>
    <sgds-tile disabled>${media}<span slot="title">Disabled</span>Emits no sgds-click</sgds-tile>
  </div>
`;

export const ActionTile = {
  render: ActionTileTemplate.bind({}),
  name: "Action tile",
  args: {},
  parameters: {},
  tags: []
};

const ActionTileLayoutTemplate = () => html`
  <div style="display: grid; gap: 16px; max-width: 480px">
    <sgds-tile
      >${media}<span slot="title">Media at start (default)</span>Media on the left of the information</sgds-tile
    >
    <sgds-tile mediaPosition="top">
      ${media}<span slot="title">Media at top</span>Media above the information
    </sgds-tile>
    <sgds-tile size="md">${media}<span slot="title">Size md</span>Less padding, space and smaller text</sgds-tile>
  </div>
`;

export const ActionTileLayout = {
  render: ActionTileLayoutTemplate.bind({}),
  name: "Action tile: media position and size",
  args: {},
  parameters: {},
  tags: []
};

const SwitchGroupTemplate = () => html`
  <sgds-tile-group
    variant="switch"
    label="Notifications"
    hintText="Turn on the ones you want"
    style="max-width: 480px"
    @sgds-change=${e => console.log("on:", e.detail.value)}
  >
    <sgds-tile value="email" checked>${media}<span slot="title">Email</span>Updates in your inbox</sgds-tile>
    <sgds-tile value="sms">${media}<span slot="title">SMS</span>Text messages to your phone</sgds-tile>
    <sgds-tile value="push">${media}<span slot="title">Push</span>Alerts on your device</sgds-tile>
  </sgds-tile-group>
`;

export const SwitchGroup = {
  render: SwitchGroupTemplate.bind({}),
  name: "Switch tiles",
  args: {},
  parameters: {},
  tags: []
};

const RadioGroupTemplate = () => html`
  <sgds-tile-group
    variant="radio"
    label="Choose a plan"
    hintText="Select one plan"
    name="plan"
    value="standard"
    style="max-width: 480px"
  >
    <sgds-tile value="basic">${media}<span slot="title">Basic</span>For individuals</sgds-tile>
    <sgds-tile value="standard">${media}<span slot="title">Standard</span>For small teams</sgds-tile>
    <sgds-tile value="premium">${media}<span slot="title">Premium</span>For organisations</sgds-tile>
  </sgds-tile-group>
`;

export const RadioGroup = {
  render: RadioGroupTemplate.bind({}),
  name: "Tile group: single select",
  args: {},
  parameters: {},
  tags: []
};

const CheckboxGroupTemplate = () => html`
  <sgds-tile-group
    variant="checkbox"
    label="Choose add-ons"
    hintText="Select all that apply"
    name="addons"
    value="support;backup"
    style="max-width: 480px"
  >
    <sgds-tile value="support">${media}<span slot="title">Support</span>Round the clock help</sgds-tile>
    <sgds-tile value="backup">${media}<span slot="title">Backup</span>Daily backups</sgds-tile>
    <sgds-tile value="analytics">${media}<span slot="title">Analytics</span>Usage reports</sgds-tile>
  </sgds-tile-group>
`;

export const CheckboxGroup = {
  render: CheckboxGroupTemplate.bind({}),
  name: "Tile group: multi select",
  args: {},
  parameters: {},
  tags: []
};

const GroupValidationTemplate = () => html`
  <form
    style="display: grid; gap: 16px; max-width: 480px"
    @submit=${e => {
      e.preventDefault();
      alert(JSON.stringify(Object.fromEntries(new FormData(e.target))));
    }}
  >
    <sgds-tile-group
      variant="radio"
      label="Choose a plan"
      name="plan"
      required
      hasFeedback
      invalidFeedback="Please select a plan"
    >
      <sgds-tile value="basic">${media}<span slot="title">Basic</span>For individuals</sgds-tile>
      <sgds-tile value="premium">${media}<span slot="title">Premium</span>For organisations</sgds-tile>
    </sgds-tile-group>
    <sgds-tile-group
      variant="checkbox"
      label="Choose add-ons"
      name="addons"
      required
      hasFeedback
      invalidFeedback="Please select at least one add-on"
    >
      <sgds-tile value="support">${media}<span slot="title">Support</span>Round the clock help</sgds-tile>
      <sgds-tile value="backup">${media}<span slot="title">Backup</span>Daily backups</sgds-tile>
    </sgds-tile-group>
    <div style="display: flex; gap: 8px">
      <sgds-button type="submit">Submit</sgds-button>
      <sgds-button type="reset" variant="outline">Reset</sgds-button>
    </div>
  </form>
`;

export const GroupValidation = {
  render: GroupValidationTemplate.bind({}),
  name: "Tile group: validation",
  args: {},
  parameters: {},
  tags: []
};

const GroupNoValidateTemplate = () => html`
  <form id="tile-group-novalidate-story-form" style="display: grid; gap: 16px; max-width: 480px">
    <sgds-tile-group
      variant="checkbox"
      id="tile-group-novalidate-story"
      noValidate
      hasFeedback
      label="Choose add-ons"
      hintText="Custom rule: choose exactly 2 add-ons"
      name="addons"
    >
      <sgds-tile value="support">${media}<span slot="title">Support</span>Round the clock help</sgds-tile>
      <sgds-tile value="backup">${media}<span slot="title">Backup</span>Daily backups</sgds-tile>
      <sgds-tile value="analytics">${media}<span slot="title">Analytics</span>Usage reports</sgds-tile>
    </sgds-tile-group>
    <div style="display: flex; gap: 8px">
      <sgds-button type="submit">Submit</sgds-button>
      <sgds-button type="reset" variant="outline">Reset</sgds-button>
    </div>
  </form>
  <script>
    {
      const noValidateTileGroup = document.querySelector("#tile-group-novalidate-story");
      const noValidateTileForm = document.querySelector("#tile-group-novalidate-story-form");

      // Returns true when the rule is met. Otherwise marks the group invalid with a message.
      const validateTileGroup = () => {
        const count = noValidateTileGroup.value ? noValidateTileGroup.value.split(";").length : 0;
        const valid = count === 2;
        noValidateTileGroup.setInvalid(!valid);
        if (!valid) noValidateTileGroup.invalidFeedback = "Choose exactly 2 add-ons (you chose " + count + ")";
        return valid;
      };

      noValidateTileGroup.addEventListener("sgds-change", validateTileGroup);
      noValidateTileForm.addEventListener("submit", e => {
        e.preventDefault();
        if (!validateTileGroup()) return;
        alert("Submitted: " + noValidateTileGroup.value);
      });
    }
  </script>
`;

export const GroupNoValidate = {
  render: GroupNoValidateTemplate.bind({}),
  name: "Tile group: custom validation with noValidate",
  args: {},
  parameters: {},
  tags: []
};

const GroupLayoutTemplate = () => html`
  <div style="display: grid; gap: 24px">
    <sgds-tile-group variant="checkbox" label="Vertical, size lg" hintText="The default" name="vertical">
      <sgds-tile value="a">${media}<span slot="title">Support</span>Round the clock help</sgds-tile>
      <sgds-tile value="b">${media}<span slot="title">Backup</span>Daily backups</sgds-tile>
    </sgds-tile-group>
    <sgds-tile-group variant="radio" label="Horizontal, size md" orientation="horizontal" size="md" name="horizontal">
      <sgds-tile value="a">${media}<span slot="title">Basic</span>For individuals</sgds-tile>
      <sgds-tile value="b">${media}<span slot="title">Standard</span>For small teams</sgds-tile>
      <sgds-tile value="c">${media}<span slot="title">Premium</span>For organisations</sgds-tile>
    </sgds-tile-group>
  </div>
`;

export const GroupLayout = {
  render: GroupLayoutTemplate.bind({}),
  name: "Tile group: size and orientation",
  args: {},
  parameters: {},
  tags: []
};

const GroupDisabledTemplate = () => html`
  <sgds-tile-group variant="radio" label="Choose a plan" disabled value="basic" style="max-width: 480px">
    <sgds-tile value="basic">${media}<span slot="title">Basic</span>For individuals</sgds-tile>
    <sgds-tile value="premium">${media}<span slot="title">Premium</span>For organisations</sgds-tile>
  </sgds-tile-group>
`;

export const GroupDisabled = {
  render: GroupDisabledTemplate.bind({}),
  name: "Tile group: disabled",
  args: {},
  parameters: {},
  tags: []
};
