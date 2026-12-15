import { html } from "lit";
import { userEvent, expect } from "storybook/test";
import { allModes } from "../../../.storybook/modes";

export const Template = ({ fluid }) => html` <sgds-masthead ?fluid=${fluid}></sgds-masthead> `;

export const args = {};

export const parameters = {
  layout: "fullscreen",
  chromatic: {
    modes: {
      mobile: allModes["sm"],
      desktop: allModes["lg"]
    }
  }
};

export const play = async ({ canvasElement }) => {
  const masthead = canvasElement.querySelector("sgds-masthead");
  const contentPanel = masthead.shadowRoot?.getElementById("sgds-masthead-content");
  const toggleButton = masthead.shadowRoot?.querySelector(".sgds-masthead-button");

  // Collapsed by default: content panel should be inert (removes from a11y tree and tab order)
  await expect(contentPanel).toHaveAttribute("inert");

  // Expand
  await userEvent.click(toggleButton);
  await expect(contentPanel).not.toHaveAttribute("inert");

  // Collapse again
  await userEvent.click(toggleButton);
  await expect(contentPanel).toHaveAttribute("inert");
};
