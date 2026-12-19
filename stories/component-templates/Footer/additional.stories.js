import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

const ExtendedTemplate = args => html`
  <sgds-footer tone=${ifDefined(args.tone)} layout=${ifDefined(args.layout)}>
    <h3 slot="title">Name of portal/digital service</h3>
    <span slot="description">Description of portal/digital service</span>
    <sgds-footer-item slot="items">
      <div slot="title">Application guidelines</div>
      <sgds-link><a href="#">Lorem Ipsum One</a></sgds-link>
      <sgds-link><a href="#">Second Level B</a></sgds-link>
      <sgds-link><a href="#">Lorem Ipsum Three</a></sgds-link>
    </sgds-footer-item>
    <sgds-footer-item slot="items">
      <div slot="title">Legislation</div>
      <sgds-link><a href="#">Legislation</a></sgds-link>
      <sgds-link><a href="#">External Link One</a></sgds-link>
      <sgds-link><a href="#">External Link Two</a></sgds-link>
    </sgds-footer-item>
    <sgds-footer-item slot="items">
      <div slot="title">Resources</div>
      <sgds-link><a href="#">All</a></sgds-link>
      <sgds-link><a href="#">Forms and Templates</a></sgds-link>
      <sgds-link><a href="#">Guides</a></sgds-link>
    </sgds-footer-item>
    <sgds-footer-item slot="items">
      <div slot="title">Resources</div>
      <sgds-link><a href="#">All</a></sgds-link>
      <sgds-link><a href="#">Forms and Templates</a></sgds-link>
      <sgds-link><a href="#">Guides</a></sgds-link>
    </sgds-footer-item>
    <sgds-footer-item slot="items">
      <div slot="title">Resources</div>
      <sgds-link><a href="#">All</a></sgds-link>
      <sgds-link><a href="#">Forms and Templates</a></sgds-link>
      <sgds-link><a href="#">Guides</a></sgds-link>
    </sgds-footer-item>
    <sgds-footer-item slot="items">
      <div slot="title">Resources</div>
      <sgds-link><a href="#">All</a></sgds-link>
      <sgds-link><a href="#">Forms and Templates</a></sgds-link>
      <sgds-link><a href="#">Guides</a></sgds-link>
    </sgds-footer-item>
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
    <a slot="social-media" href="https://www.facebook.com">
      <sgds-icon name="facebook"></sgds-icon>
    </a>
    <a slot="social-media" href="https://www.instagram.com">
      <sgds-icon name="instagram"></sgds-icon>
    </a>
    <a slot="social-media" href="https://www.linkedin.com">
      <sgds-icon name="linkedin"></sgds-icon>
    </a>
    <a slot="social-media" href="https://www.x.com">
      <sgds-icon name="twitter-x"></sgds-icon>
    </a>
    <a slot="social-media" href="https://www.youtube.com">
      <sgds-icon name="youtube"></sgds-icon>
    </a>
  </sgds-footer>
`;

export const Extended = {
  render: ExtendedTemplate.bind({}),
  name: "Extended",
  args: {},
  parameters: { layout: "fullscreen" },
  tags: []
};

export const NeutralTone = {
  render: Template.bind({}),
  name: "Neutral Tone",
  args: { ...args, tone: "neutral" },
  parameters,
  tags: []
};

export const NeutralToneExtended = {
  render: ExtendedTemplate.bind({}),
  name: "Neutral Tone Extended",
  args: { tone: "neutral" },
  parameters: { layout: "fullscreen" },
  tags: []
};
