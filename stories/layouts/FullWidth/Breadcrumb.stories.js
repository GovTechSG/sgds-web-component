import { html } from "lit";

export default {
  parameters: { controls: { disable: true }, actions: { disable: true }, interactions: { disable: true } },
  title: "Layouts/Full Width/Breadcrumb"
};

const placeholderStyle = html`
  <style>
    .content-placeholder {
      min-height: calc(100vh - 108px);
      background-image: repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 6px,
        var(--sgds-border-color-muted, #e5e7eb) 6px,
        var(--sgds-border-color-muted, #e5e7eb) 7px
      );
    }
  </style>
`;

const Template = () => html`
  ${placeholderStyle}
  <div class="sgds:bg-default sgds:min-h-screen sgds:flex sgds:flex-col">
    <div>
      <sgds-masthead></sgds-masthead>
      <sgds-mainnav>
        <strong slot="brand" class="sgds:flex sgds:items-center sgds:self-center">Logo</strong>
        <sgds-mainnav-dropdown ariaLabel="Workspace menu">
          <span slot="toggler">Workspace</span>
          <sgds-dropdown-item ariaLabel="Dashboard"><a href="#">Dashboard</a></sgds-dropdown-item>
          <sgds-dropdown-item ariaLabel="Analytics"><a href="#">Analytics</a></sgds-dropdown-item>
        </sgds-mainnav-dropdown>
        <sgds-mainnav-dropdown ariaLabel="Manage menu">
          <span slot="toggler">Manage</span>
          <sgds-dropdown-item ariaLabel="Team"><a href="#">Team</a></sgds-dropdown-item>
          <sgds-dropdown-item ariaLabel="Reports"><a href="#">Reports</a></sgds-dropdown-item>
        </sgds-mainnav-dropdown>
        <div slot="end">
          <sgds-button variant="primary" size="sm">New</sgds-button>
        </div>
      </sgds-mainnav>
    </div>
    <div class="sgds:flex sgds:flex-col sgds:flex-1">
      <main class="sgds:flex-1">
        <div class="sgds:border-b sgds:border-muted sgds:text-body-sm">
          <div class="sgds-container sgds:py-md">
            <sgds-breadcrumb>
              <sgds-breadcrumb-item><a href="#">Home</a></sgds-breadcrumb-item>
              <sgds-breadcrumb-item><a href="#">Section</a></sgds-breadcrumb-item>
              <sgds-breadcrumb-item active><a href="#">Current Page</a></sgds-breadcrumb-item>
            </sgds-breadcrumb>
          </div>
        </div>
        <div class="sgds-container sgds:py-layout-md sgds:flex sgds:flex-col">
          <div class="content-placeholder sgds:border sgds:border-muted sgds:flex-1"></div>
        </div>
      </main>
      <sgds-footer>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Contact Us</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">FAQ</a></sgds-link>
        <sgds-link slot="mandatory"><a href="#">Sitemap</a></sgds-link>
        <sgds-link slot="mandatory"
          ><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link
        >
        <sgds-link slot="mandatory"
          ><a href="https://www.designsystem.tech.gov.sg/privacy/">Privacy Statement</a></sgds-link
        >
        <sgds-link slot="mandatory"><a href="https://www.designsystem.tech.gov.sg/privacy/">Terms of Use</a></sgds-link>
      </sgds-footer>
    </div>
  </div>
`;

export const Breadcrumb = {
  render: Template.bind({}),
  name: "Breadcrumb",
  args: {},
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"]
};
