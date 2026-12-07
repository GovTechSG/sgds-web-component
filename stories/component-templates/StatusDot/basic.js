import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

export const Template = args =>
  html`<sgds-status-dot tone=${ifDefined(args.tone)} iconName=${ifDefined(args.iconName)}></sgds-status-dot>`;

export const args = {};

export const parameters = {};

export const play = undefined;
