import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

export const Template = args => html`<sgds-status-dot indicator=${ifDefined(args.indicator)}></sgds-status-dot>`;

export const args = {};

export const parameters = {};

export const play = undefined;
