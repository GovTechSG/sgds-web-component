import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

export const Template = args => html`<sgds-status-dot variant=${ifDefined(args.variant)}></sgds-status-dot>`;

export const args = {};

export const parameters = {};

export const play = undefined;
