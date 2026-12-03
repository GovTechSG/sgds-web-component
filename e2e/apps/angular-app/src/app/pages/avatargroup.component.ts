import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@govtechsg/sgds-web-component";

@Component({
  selector: "page-avatar-group",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="sgds-container-sidebar sgds:py-layout-md">
      <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">AvatarGroup</h1>
      <div class="sgds:mt-gap-text-md">
        <sgds-avatar-group>
        <sgds-avatar variant="initials" initials="A1" color="brand"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A2" color="blue"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A3" color="green"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A4" color="red"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A5" color="purple"></sgds-avatar>
        <sgds-avatar variant="initials" initials="A6" color="cyan"></sgds-avatar>
      </sgds-avatar-group>
      </div>
    </div>
  `,
})
export class AvatarGroupPageComponent {}
