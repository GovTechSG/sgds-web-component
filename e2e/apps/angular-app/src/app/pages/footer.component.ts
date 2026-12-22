import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@govtechsg/sgds-web-component";

@Component({
  selector: "page-footer",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="sgds-container-sidebar sgds:py-layout-md">
      <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">Footer</h1>
      <div class="sgds:mt-gap-text-md">
        <sgds-footer>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Contact</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link>
        <sgds-link slot="mandatory"><a href="/privacy">Privacy Statement</a></sgds-link>
        <sgds-link slot="mandatory"><a href="/terms">Terms of Use</a></sgds-link>
      </sgds-footer>
      </div>
    </div>
  `,
})
export class FooterPageComponent {}
