import { html } from "lit";

export default {
  parameters: { controls: { disable: true }, actions: { disable: true }, interactions: { disable: true } },
  title: "Layouts/With Sidebar/Overlay"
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

const sidebarNav = html`
  <sgds-sidebar variant="overlay" active="dashboard" scrim>
    <div slot="brandName">My App</div>
    <sgds-sidebar-section title="Workspace" name="workspace">
      <sgds-sidebar-item name="dashboard" title="Dashboard">
        <sgds-icon name="grid-fill" slot="icon" size="md"></sgds-icon>
        <a href="#"></a>
      </sgds-sidebar-item>
      <sgds-sidebar-item name="analytics" title="Analytics">
        <sgds-icon name="trend-up" slot="icon" size="md"></sgds-icon>
        <a href="#"></a>
      </sgds-sidebar-item>
    </sgds-sidebar-section>
    <sgds-sidebar-section title="Manage" name="manage">
      <sgds-sidebar-item name="team" title="Team">
        <sgds-icon name="user-circle" slot="icon" size="md"></sgds-icon>
        <a href="#"></a>
      </sgds-sidebar-item>
      <sgds-sidebar-item name="settings" title="Settings">
        <sgds-icon name="laptop-gear" slot="icon" size="md"></sgds-icon>
        <a href="#"></a>
      </sgds-sidebar-item>
    </sgds-sidebar-section>
  </sgds-sidebar>
`;

const Template = () => html`
  ${placeholderStyle}
  <div class="sgds:bg-default sgds:h-screen sgds:flex sgds:flex-col sgds:overflow-hidden">
    <div class="sgds:flex-none">
      <sgds-masthead fluid></sgds-masthead>
      <sgds-mainnav fluid>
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
    <div class="sgds:border-b sgds:border-muted sgds:text-body-sm">
      <div class="sgds:py-md sgds:px-sm sgds:flex sgds:items-center sgds:gap-layout-md">
        <sgds-icon-button
          data-sidebar-toggler="true"
          size="sm"
          tone="neutral"
          variant="ghost"
          name="sidebar-expand"
          ariaLabel="Toggle sidebar"
          @click=${() => document.querySelector("sgds-sidebar").toggleCollapsed()}
        ></sgds-icon-button>
        <sgds-breadcrumb>
          <sgds-breadcrumb-item><a href="#">Home</a></sgds-breadcrumb-item>
          <sgds-breadcrumb-item><a href="#">Section</a></sgds-breadcrumb-item>
          <sgds-breadcrumb-item active><a href="#">Current Page</a></sgds-breadcrumb-item>
        </sgds-breadcrumb>
      </div>
    </div>
    <div class="sgds:flex sgds:flex-row sgds:flex-1 sgds:overflow-hidden sgds:relative">
      ${sidebarNav}
      <div class="sgds:flex sgds:flex-col sgds:flex-1 sgds:overflow-y-auto">
        <div class="sgds-container-sidebar sgds:py-layout-md sgds:flex-1">
          <div class="sgds-grid">
            <div
              class="content-placeholder sgds:border sgds:border-muted sgds-col-4 sgds-col-sm-8 sgds-col-lg-12"
            ></div>
          </div>
        </div>
        <sgds-footer tone="neutral">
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
          <sgds-link slot="mandatory"
            ><a href="https://www.designsystem.tech.gov.sg/privacy/">Terms of Use</a></sgds-link
          >
        </sgds-footer>
      </div>
    </div>
  </div>
`;

export const SidebarOverlay = {
  render: Template.bind({}),
  name: "Overlay",
  args: {},
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"]
};
