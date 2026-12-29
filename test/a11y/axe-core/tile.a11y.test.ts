import "../../sgds-web-component";
import { fixture, expect } from "@open-wc/testing";
import { html } from "lit";

describe("Tile a11y", () => {
  it("sgds-tile action tile should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile>
        <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
        <span slot="title">Apply for a grant</span>
        Start a new application
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile action tile selected should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile checked>
        <span slot="title">Apply for a grant</span>
        Start a new application
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile action tile disabled should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile disabled>
        <span slot="title">Apply for a grant</span>
        Start a new application
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile checkbox should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile variant="checkbox" name="addon" value="support">
        <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
        <span slot="title">Support</span>
        Round the clock help
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile checkbox checked should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile variant="checkbox" name="addon" value="support" checked>
        <span slot="title">Support</span>
        Round the clock help
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile radio should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile variant="radio" name="plan" value="basic">
        <span slot="title">Basic</span>
        For individuals
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile switch should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile variant="switch">
        <span slot="title">Notifications</span>
        Email me about updates
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile media on top should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile variant="checkbox" orientation="vertical" value="support">
        <sgds-icon slot="media" name="placeholder" size="xl"></sgds-icon>
        <span slot="title">Support</span>
        Round the clock help
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile required invalid with feedback should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile variant="checkbox" value="terms" required hasFeedback invalid>
        <span slot="title">Accept the terms</span>
        You must accept to continue
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-tile disabled checkbox should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile variant="checkbox" value="support" disabled>
        <span slot="title">Support</span>
        Round the clock help
      </sgds-tile>
    `);
    await expect(el).to.be.accessible();
  });
});

describe("Tile group a11y", () => {
  it("sgds-tile-group radio should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile-group variant="radio" label="Choose a plan">
        <sgds-tile value="basic"><span slot="title">Basic</span>For individuals</sgds-tile>
        <sgds-tile value="premium"><span slot="title">Premium</span>For organisations</sgds-tile>
      </sgds-tile-group>
    `);
    await new Promise(resolve => setTimeout(resolve));
    await expect(el).to.be.accessible();
  });

  it("sgds-tile-group radio with hintText and a selected value should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile-group variant="radio" label="Choose a plan" hintText="Select one plan" value="basic">
        <sgds-tile value="basic"><span slot="title">Basic</span>For individuals</sgds-tile>
        <sgds-tile value="premium"><span slot="title">Premium</span>For organisations</sgds-tile>
      </sgds-tile-group>
    `);
    await new Promise(resolve => setTimeout(resolve));
    await expect(el).to.be.accessible();
  });

  it("sgds-tile-group checkbox should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile-group
        variant="checkbox"
        label="Choose add-ons"
        hintText="Select all that apply"
        value="support;backup"
      >
        <sgds-tile value="support"><span slot="title">Support</span>Help at any hour</sgds-tile>
        <sgds-tile value="backup"><span slot="title">Backup</span>Daily backups</sgds-tile>
        <sgds-tile value="analytics"><span slot="title">Analytics</span>Usage reports</sgds-tile>
      </sgds-tile-group>
    `);
    await new Promise(resolve => setTimeout(resolve));
    await expect(el).to.be.accessible();
  });

  it("sgds-tile-group radio invalid with feedback should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile-group
        variant="radio"
        label="Choose a plan"
        required
        hasFeedback
        invalid
        invalidFeedback="Please select a plan"
      >
        <sgds-tile value="basic"><span slot="title">Basic</span>For individuals</sgds-tile>
        <sgds-tile value="premium"><span slot="title">Premium</span>For organisations</sgds-tile>
      </sgds-tile-group>
    `);
    await new Promise(resolve => setTimeout(resolve));
    await expect(el).to.be.accessible();
  });

  it("sgds-tile-group checkbox invalid with feedback should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile-group
        variant="checkbox"
        label="Choose add-ons"
        required
        hasFeedback
        invalid
        invalidFeedback="Please select at least one add-on"
      >
        <sgds-tile value="support"><span slot="title">Support</span>Help at any hour</sgds-tile>
        <sgds-tile value="backup"><span slot="title">Backup</span>Daily backups</sgds-tile>
      </sgds-tile-group>
    `);
    await new Promise(resolve => setTimeout(resolve));
    await expect(el).to.be.accessible();
  });

  it("sgds-tile-group disabled should be accessible", async () => {
    const el = await fixture(html`
      <sgds-tile-group variant="radio" label="Choose a plan" disabled value="basic">
        <sgds-tile value="basic"><span slot="title">Basic</span>For individuals</sgds-tile>
        <sgds-tile value="premium"><span slot="title">Premium</span>For organisations</sgds-tile>
      </sgds-tile-group>
    `);
    await new Promise(resolve => setTimeout(resolve));
    await expect(el).to.be.accessible();
  });
});
