import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

export const Template = args => {
  return html`
    <sgds-footer
      copyrightLiner=${ifDefined(args.copyrightLiner)}
      tone=${ifDefined(args.tone)}
      layout=${ifDefined(args.layout)}
      lastUpdatedDate=${ifDefined(args.lastUpdatedDate)}
    >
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
  `;
};

export const args = {};

export const parameters = {
  layout: "fullscreen"
};

export const play = undefined;
