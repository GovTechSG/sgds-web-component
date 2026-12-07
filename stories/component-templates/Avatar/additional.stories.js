import { html } from "lit";

// --- Variants ---

const VariantTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar variant="icon"></sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=5" alt="User photo"></sgds-avatar>
    <sgds-avatar variant="initials" initials="AV"></sgds-avatar>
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

const SizeIconTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    ${sizes.map(s => html`<sgds-avatar variant="icon" size=${s}></sgds-avatar>`)}
  </div>
`;

const SizeImageTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    ${sizes.map(
      s => html`<sgds-avatar variant="image" size=${s} src="https://i.pravatar.cc/150?img=5" alt="User"></sgds-avatar>`
    )}
  </div>
`;

const SizeInitialsTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    ${sizes.map(s => html`<sgds-avatar variant="initials" size=${s} initials="AV" color="brand"></sgds-avatar>`)}
  </div>
`;

export const SizesIcon = {
  render: SizeIconTemplate.bind({}),
  name: "Sizes (icon)",
  args: {},
  parameters: {}
};

export const SizesImage = {
  render: SizeImageTemplate.bind({}),
  name: "Sizes (image)",
  args: {},
  parameters: {}
};

export const SizesInitials = {
  render: SizeInitialsTemplate.bind({}),
  name: "Sizes (initials)",
  args: {},
  parameters: {}
};

// --- Colours ---

const colors = ["brand", "blue", "green", "red", "yellow", "purple", "cyan", "white", "black"];

const ColourFilledTemplate = _ => html`
  <div class="sgds:flex sgds:flex-wrap sgds:gap-lg sgds:items-center">
    ${colors.map(c => html`<sgds-avatar variant="initials" initials="AV" color=${c}></sgds-avatar>`)}
  </div>
`;

const ColourOutlinedTemplate = _ => html`
  <div class="sgds:flex sgds:flex-wrap sgds:gap-lg sgds:items-center">
    ${colors.map(c => html`<sgds-avatar variant="initials" initials="AV" color=${c} outlined></sgds-avatar>`)}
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

// --- Status indicator ---

const StatusPositionTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar status-position="top-right">
      <span
        slot="status"
        style="width:12px;height:12px;border-radius:50%;background:#0e7c3d;border:2px solid white;display:block;"
      ></span>
    </sgds-avatar>
    <sgds-avatar status-position="bottom-right">
      <span
        slot="status"
        style="width:12px;height:12px;border-radius:50%;background:#0e7c3d;border:2px solid white;display:block;"
      ></span>
    </sgds-avatar>
    <sgds-avatar>
      <span
        slot="status"
        style="min-width:16px;height:16px;border-radius:9999px;background:#cf2323;color:white;font-size:10px;line-height:12px;font-weight:600;display:grid;place-items:center;padding:2px 4px;box-sizing:border-box;"
        >3</span
      >
    </sgds-avatar>
  </div>
`;

export const StatusIndicator = {
  render: StatusPositionTemplate.bind({}),
  name: "Status indicator",
  args: {},
  parameters: {}
};

// --- Clickable (anchor slot) ---

const ClickableTemplate = _ => html`
  <div class="sgds:flex sgds:gap-lg sgds:items-center">
    <sgds-avatar variant="icon">
      <a slot="anchor" href="#profile" aria-label="Go to profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=5" alt="User">
      <a slot="anchor" href="#profile" aria-label="Go to profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="initials" initials="AV" color="brand">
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
    <sgds-avatar disabled></sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=5" alt="User" disabled></sgds-avatar>
    <sgds-avatar variant="initials" initials="AV" color="brand" disabled></sgds-avatar>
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
      <sgds-avatar variant="initials" initials="A1" color="brand"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A2" color="blue"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A3" color="green"></sgds-avatar>
    </sgds-avatar-group>
    <sgds-avatar-group>
      <sgds-avatar variant="initials" initials="A1" color="brand"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A2" color="blue"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A3" color="green"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A4" color="red"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A5" color="purple"></sgds-avatar>
    </sgds-avatar-group>
    <sgds-avatar-group>
      <sgds-avatar variant="initials" initials="A1" color="brand"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A2" color="blue"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A3" color="green"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A4" color="red"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A5" color="purple"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A6" color="cyan"></sgds-avatar>
      <sgds-avatar variant="initials" initials="A7" color="yellow"></sgds-avatar>
    </sgds-avatar-group>
  </div>
`;

const GroupOutlinedTemplate = _ => html`
  <sgds-avatar-group outlined>
    <sgds-avatar variant="initials" initials="A1" color="brand"></sgds-avatar>
    <sgds-avatar variant="initials" initials="A2" color="blue"></sgds-avatar>
    <sgds-avatar variant="initials" initials="A3" color="green"></sgds-avatar>
    <sgds-avatar variant="initials" initials="A4" color="red"></sgds-avatar>
    <sgds-avatar variant="initials" initials="A5" color="purple"></sgds-avatar>
    <sgds-avatar variant="initials" initials="A6" color="cyan"></sgds-avatar>
  </sgds-avatar-group>
`;

const GroupSizesTemplate = _ => html`
  <div class="sgds:flex sgds:flex-col sgds:gap-lg">
    ${sizes.map(
      s => html`
        <sgds-avatar-group>
          <sgds-avatar variant="initials" initials="A1" color="brand" size=${s}></sgds-avatar>
          <sgds-avatar variant="initials" initials="A2" color="blue" size=${s}></sgds-avatar>
          <sgds-avatar variant="initials" initials="A3" color="green" size=${s}></sgds-avatar>
          <sgds-avatar variant="initials" initials="A4" color="red" size=${s}></sgds-avatar>
          <sgds-avatar variant="initials" initials="A5" color="purple" size=${s}></sgds-avatar>
          <sgds-avatar variant="initials" initials="A6" color="cyan" size=${s}></sgds-avatar>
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
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=1" alt="User 1">
      <a slot="anchor" href="#user-1" aria-label="View User 1 profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=2" alt="User 2">
      <a slot="anchor" href="#user-2" aria-label="View User 2 profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=3" alt="User 3">
      <a slot="anchor" href="#user-3" aria-label="View User 3 profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=4" alt="User 4">
      <a slot="anchor" href="#user-4" aria-label="View User 4 profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=5" alt="User 5">
      <a slot="anchor" href="#user-5" aria-label="View User 5 profile"></a>
    </sgds-avatar>
    <sgds-avatar variant="image" src="https://i.pravatar.cc/150?img=6" alt="User 6">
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
