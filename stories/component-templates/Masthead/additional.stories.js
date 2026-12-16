import { userEvent, expect } from "storybook/test";

export const Fluid = {
  render: Template.bind({}),
  name: "Fluid",
  args: { fluid: true },
  parameters,
  tags: []
};

export const Expanded = {
  render: Template.bind({}),
  name: "Expanded",
  args: {},
  parameters,
  tags: [],
  play: async ({ canvasElement }) => {
    const masthead = canvasElement.querySelector("sgds-masthead");
    const toggleButton = masthead.shadowRoot?.querySelector(".sgds-masthead-button");
    const trustedLink = masthead.shadowRoot?.querySelector(".trusted-websites-link");

    // Expand the panel
    await userEvent.click(toggleButton);

    // Trusted websites link should be focusable when expanded
    trustedLink?.focus();
    await expect(masthead.shadowRoot?.activeElement).toBe(trustedLink);
  }
};
