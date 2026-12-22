'use client';

import { SgdsFooter, SgdsLink } from '@govtechsg/sgds-web-component/react';

export const Footer = () => {
  return (
    <>
      <SgdsFooter>
        <SgdsLink slot="mandatory"><a href="https://form.gov.sg/">Contact</a></SgdsLink>
        <SgdsLink slot="mandatory"><a href="https://form.gov.sg/">Feedback</a></SgdsLink>
        <SgdsLink slot="mandatory"><a href="https://www.tech.gov.sg/report-vulnerability/" target="_blank">Report Vulnerability</a></SgdsLink>
        <SgdsLink slot="mandatory"><a href="/privacy">Privacy Statement</a></SgdsLink>
        <SgdsLink slot="mandatory"><a href="/terms">Terms of Use</a></SgdsLink>
      </SgdsFooter>
    </>
  );
};
