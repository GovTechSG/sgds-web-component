import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@govtechsg/sgds-web-component";

@Component({
  selector: "page-otp-input",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="sgds-container-sidebar sgds:py-layout-md">
      <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">OtpInput</h1>
      <div class="sgds:mt-gap-text-md">
        <sgds-otp-input variant="separate" length="6" label="OtpInput" size="lg"></sgds-otp-input>
      </div>
    </div>
  `,
})
export class OtpInputPageComponent {}
