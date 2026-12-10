import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@govtechsg/sgds-web-component";

@Component({
  selector: "page-avatar",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="sgds-container-sidebar sgds:py-layout-md">
      <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">Avatar</h1>
      <div class="sgds:mt-gap-text-md">
        <sgds-avatar variant="default" size="md" tone="white" indicator-position="top-right"></sgds-avatar>
      </div>
    </div>
  `,
})
export class AvatarPageComponent {}
