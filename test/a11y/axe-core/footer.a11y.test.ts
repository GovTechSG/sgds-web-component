import "../../sgds-web-component";
import { fixture, expect } from "@open-wc/testing";
import { html } from "lit";

describe("Footer a11y", () => {
  it("sgds-footer with mandatory slot links should be accessible", async () => {
    const el = await fixture(html`
      <sgds-footer>
        <h2 slot="title">Portal Name</h2>
        <p slot="description">Brief description of the portal</p>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Contact Us</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></sgds-link>
        <sgds-link slot="mandatory"
          ><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link
        >
        <sgds-link slot="mandatory"><a href="https://example.com/privacy">Privacy Statement</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://example.com/terms">Terms of Use</a></sgds-link>
      </sgds-footer>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-footer with neutral tone and mandatory slot links should be accessible", async () => {
    const el = await fixture(html`
      <sgds-footer tone="neutral">
        <h2 slot="title">Portal Name</h2>
        <p slot="description">Brief description of the portal</p>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Contact Us</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></sgds-link>
        <sgds-link slot="mandatory"
          ><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></sgds-link
        >
        <sgds-link slot="mandatory"><a href="https://example.com/privacy">Privacy Statement</a></sgds-link>
        <sgds-link slot="mandatory"><a href="https://example.com/terms">Terms of Use</a></sgds-link>
      </sgds-footer>
    `);
    await expect(el).to.be.accessible();
  });

  it("sgds-footer with deprecated href props should be accessible", async () => {
    const el = await fixture(html`
      <sgds-footer
        contacthref="https://form.gov.sg/"
        feedbackhref="https://form.gov.sg/"
        privacyhref="https://example.com/privacy"
        termsofusehref="https://example.com/terms"
      >
        <h2 slot="title">Portal Name</h2>
        <p slot="description">Brief description of the portal</p>
      </sgds-footer>
    `);
    await expect(el).to.be.accessible();
  });
});
