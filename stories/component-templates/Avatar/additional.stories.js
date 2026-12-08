import { html } from "lit";

// --- Variants ---

const VariantTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar tooltiptext="Icon avatar"></sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User photo"
      tooltiptext="Jane Smith"
    ></sgds-avatar>
    <sgds-avatar variant="initials" initials="AV" tooltiptext="Alex Volkov"></sgds-avatar>
  </div>
`;

export const Variants = {
  render: VariantTemplate.bind({}),
  name: "Variants",
  args: {},
  parameters: {}
};

// --- Sizes ---

const sizes = ["2-xs", "xs", "sm", "md", "lg"];

const SizesTemplate = _ => html`
  <div class="sgds:flex sgds:flex-col sgds:gap-lg">
    <div class="sgds:flex sgds:gap-lg sgds:items-center">
      ${sizes.map(s => html`<sgds-avatar size=${s} tooltiptext="${s}"></sgds-avatar>`)}
    </div>
    <div class="sgds:flex sgds:gap-lg sgds:items-center">
      ${sizes.map(
        s =>
          html`<sgds-avatar
            variant="image"
            size=${s}
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
            alt="User"
            tooltiptext="${s}"
          ></sgds-avatar>`
      )}
    </div>
    <div class="sgds:flex sgds:gap-lg sgds:items-center">
      ${sizes.map(
        s => html`<sgds-avatar variant="initials" size=${s} initials="AV" tone="blue" tooltiptext="${s}"></sgds-avatar>`
      )}
    </div>
  </div>
`;

export const Sizes = {
  render: SizesTemplate.bind({}),
  name: "Sizes",
  args: {},
  parameters: {}
};

// --- Colours ---

const colors = ["blue", "green", "red", "yellow", "purple", "cyan", "white", "black"];

const ColourFilledTemplate = _ => html`
  <div class="sgds:flex sgds:flex-wrap sgds:gap-lg sgds:items-center">
    ${colors.map(c => html`<sgds-avatar variant="initials" initials="AV" tone=${c} tooltiptext="${c}"></sgds-avatar>`)}
  </div>
`;

const ColourOutlinedTemplate = _ => html`
  <div class="sgds:flex sgds:flex-wrap sgds:gap-lg sgds:items-center">
    ${colors.map(
      c =>
        html`<sgds-avatar
          variant="initials"
          initials="AV"
          tone=${c}
          outlined
          tooltiptext="${c} outlined"
        ></sgds-avatar>`
    )}
  </div>
`;

export const ColoursFilled = {
  render: ColourFilledTemplate.bind({}),
  name: "Colours (filled)",
  args: {},
  parameters: {}
};

export const ColoursOutlined = {
  render: ColourOutlinedTemplate.bind({}),
  name: "Colours (outlined)",
  args: {},
  parameters: {}
};

// --- Indicator ---

const IndicatorTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar tooltiptext="Online">
      <sgds-status-dot slot="indicator" tone="success"></sgds-status-dot>
    </sgds-avatar>
    <sgds-avatar tooltiptext="Away">
      <sgds-status-dot slot="indicator" tone="warning"></sgds-status-dot>
    </sgds-avatar>
    <sgds-avatar tooltiptext="Error">
      <sgds-status-dot slot="indicator" tone="danger" iconName="xcircle-fill"></sgds-status-dot>
    </sgds-avatar>
    <sgds-avatar tooltiptext="Verified">
      <sgds-status-dot slot="indicator" tone="success" iconName="check-circle-fill"></sgds-status-dot>
    </sgds-avatar>
    <sgds-avatar tooltiptext="3 notifications">
      <span
        slot="indicator"
        style="min-width:16px;height:16px;border-radius:9999px;background:#cf2323;color:white;font-size:10px;line-height:12px;font-weight:600;display:grid;place-items:center;padding:2px 4px;box-sizing:border-box;"
        >3</span
      >
    </sgds-avatar>
  </div>
`;

export const Indicator = {
  render: IndicatorTemplate.bind({}),
  name: "Indicator",
  args: {},
  parameters: {}
};

// --- Indicator position ---

const IndicatorPositionTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar indicatorposition="top-right" tooltiptext="Top right">
      <sgds-status-dot slot="indicator" tone="success"></sgds-status-dot>
    </sgds-avatar>
    <sgds-avatar indicatorposition="bottom-right" tooltiptext="Bottom right">
      <sgds-status-dot slot="indicator" tone="success"></sgds-status-dot>
    </sgds-avatar>
  </div>
`;

export const IndicatorPosition = {
  render: IndicatorPositionTemplate.bind({}),
  name: "Indicator position",
  args: {},
  parameters: {}
};

// --- Clickable (anchor slot) ---

const ClickableTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar tooltiptext="Go to profile">
      <a slot="anchor" href="#profile" aria-label="Go to profile"></a>
    </sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User"
      tooltiptext="Jane Smith"
    >
      <a slot="anchor" href="#profile" aria-label="Go to profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="initials" initials="AV" tone="blue" tooltiptext="Alex Volkov">
      <a slot="anchor" href="#profile" aria-label="Go to profile"></a>
    </sgds-avatar>
  </div>
`;

export const Clickable = {
  render: ClickableTemplate.bind({}),
  name: "Clickable",
  args: {},
  parameters: {}
};

// --- Disabled ---

const DisabledTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar disabled tooltiptext="Disabled user"></sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User"
      disabled
      tooltiptext="Disabled user"
    ></sgds-avatar>
    <sgds-avatar variant="initials" initials="AV" tone="blue" disabled tooltiptext="Disabled user"></sgds-avatar>
  </div>
`;

export const Disabled = {
  render: DisabledTemplate.bind({}),
  name: "Disabled",
  args: {},
  parameters: {}
};

// --- Avatar group ---

const GroupTemplate = _ => html`
  <div class="sgds:flex sgds:flex-col sgds:gap-lg">
    <sgds-avatar-group>
      <sgds-avatar variant="initials" initials="AL" tone="purple" tooltiptext="Alice"></sgds-avatar>
      <sgds-avatar variant="initials" initials="BT" tone="blue" tooltiptext="Bob"></sgds-avatar>
      <sgds-avatar variant="initials" initials="CW" tone="green" tooltiptext="Charlie"></sgds-avatar>
    </sgds-avatar-group>
    <sgds-avatar-group>
      <sgds-avatar variant="initials" initials="AL" tone="purple" tooltiptext="Alice"></sgds-avatar>
      <sgds-avatar variant="initials" initials="BT" tone="blue" tooltiptext="Bob"></sgds-avatar>
      <sgds-avatar variant="initials" initials="CW" tone="green" tooltiptext="Charlie"></sgds-avatar>
      <sgds-avatar variant="initials" initials="DL" tone="red" tooltiptext="Diana"></sgds-avatar>
      <sgds-avatar variant="initials" initials="EM" tone="purple" tooltiptext="Eve"></sgds-avatar>
    </sgds-avatar-group>
    <sgds-avatar-group>
      <sgds-avatar variant="initials" initials="AL" tone="purple" tooltiptext="Alice"></sgds-avatar>
      <sgds-avatar variant="initials" initials="BT" tone="blue" tooltiptext="Bob"></sgds-avatar>
      <sgds-avatar variant="initials" initials="CW" tone="green" tooltiptext="Charlie"></sgds-avatar>
      <sgds-avatar variant="initials" initials="DL" tone="red" tooltiptext="Diana"></sgds-avatar>
      <sgds-avatar variant="initials" initials="EM" tone="purple" tooltiptext="Eve"></sgds-avatar>
      <sgds-avatar variant="initials" initials="FK" tone="cyan" tooltiptext="Frank"></sgds-avatar>
      <sgds-avatar variant="initials" initials="GH" tone="yellow" tooltiptext="Grace"></sgds-avatar>
    </sgds-avatar-group>
  </div>
`;

const GroupOutlinedTemplate = _ => html`
  <sgds-avatar-group outlined>
    <sgds-avatar variant="initials" initials="AL" tone="purple" tooltiptext="Alice"></sgds-avatar>
    <sgds-avatar variant="initials" initials="BT" tone="blue" tooltiptext="Bob"></sgds-avatar>
    <sgds-avatar variant="initials" initials="CW" tone="green" tooltiptext="Charlie"></sgds-avatar>
    <sgds-avatar variant="initials" initials="DL" tone="red" tooltiptext="Diana"></sgds-avatar>
    <sgds-avatar variant="initials" initials="EM" tone="purple" tooltiptext="Eve"></sgds-avatar>
    <sgds-avatar variant="initials" initials="FK" tone="cyan" tooltiptext="Frank"></sgds-avatar>
  </sgds-avatar-group>
`;

const GroupSizesTemplate = _ => html`
  <div class="sgds:flex sgds:flex-col sgds:gap-lg">
    ${sizes.map(
      s => html`
        <sgds-avatar-group>
          <sgds-avatar variant="initials" initials="AL" tone="purple" size=${s} tooltiptext="Alice"></sgds-avatar>
          <sgds-avatar variant="initials" initials="BT" tone="blue" size=${s} tooltiptext="Bob"></sgds-avatar>
          <sgds-avatar variant="initials" initials="CW" tone="green" size=${s} tooltiptext="Charlie"></sgds-avatar>
          <sgds-avatar variant="initials" initials="DL" tone="red" size=${s} tooltiptext="Diana"></sgds-avatar>
          <sgds-avatar variant="initials" initials="EM" tone="purple" size=${s} tooltiptext="Eve"></sgds-avatar>
          <sgds-avatar variant="initials" initials="FK" tone="cyan" size=${s} tooltiptext="Frank"></sgds-avatar>
        </sgds-avatar-group>
      `
    )}
  </div>
`;

export const Group = {
  render: GroupTemplate.bind({}),
  name: "Group",
  args: {},
  parameters: {}
};

export const GroupOutlined = {
  render: GroupOutlinedTemplate.bind({}),
  name: "Group (outlined)",
  args: {},
  parameters: {}
};

export const GroupSizes = {
  render: GroupSizesTemplate.bind({}),
  name: "Group (sizes)",
  args: {},
  parameters: {}
};

const GroupClickableTemplate = _ => html`
  <sgds-avatar-group>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User 1"
      tooltiptext="User 1"
    >
      <a slot="anchor" href="#user-1" aria-label="View User 1 profile"></a>
    </sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User 2"
      tooltiptext="User 2"
    >
      <a slot="anchor" href="#user-2" aria-label="View User 2 profile"></a>
    </sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User 3"
      tooltiptext="User 3"
    >
      <a slot="anchor" href="#user-3" aria-label="View User 3 profile"></a>
    </sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User 4"
      tooltiptext="User 4"
    >
      <a slot="anchor" href="#user-4" aria-label="View User 4 profile"></a>
    </sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User 5"
      tooltiptext="User 5"
    >
      <a slot="anchor" href="#user-5" aria-label="View User 5 profile"></a>
    </sgds-avatar>
    <sgds-avatar
      variant="image"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      alt="User 6"
      tooltiptext="User 6"
    >
      <a slot="anchor" href="#user-6" aria-label="View User 6 profile"></a>
    </sgds-avatar>
  </sgds-avatar-group>
`;

export const GroupClickable = {
  render: GroupClickableTemplate.bind({}),
  name: "Group (clickable)",
  args: {},
  parameters: {}
};
