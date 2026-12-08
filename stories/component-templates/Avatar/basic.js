import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

export const Template = args => html`
  <sgds-avatar
    variant=${ifDefined(args.variant)}
    size=${ifDefined(args.size)}
    tone=${ifDefined(args.tone)}
    ?outlined=${args.outlined}
    ?disabled=${args.disabled}
    initials=${ifDefined(args.initials)}
    src=${ifDefined(args.src)}
    alt=${ifDefined(args.alt)}
    indicator-position=${ifDefined(args.indicatorPosition)}
    tooltiptext=${ifDefined(args.tooltipText)}
  ></sgds-avatar>
`;

export const args = {};

export const parameters = {};

export const play = undefined;
