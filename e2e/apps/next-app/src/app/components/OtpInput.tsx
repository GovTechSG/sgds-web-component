'use client';

import { SgdsOtpInput } from '@govtechsg/sgds-web-component/react';

export const OtpInput = () => {
  return (
    <>
      <SgdsOtpInput variant="separate" length={6} label="OtpInput" size="lg"></SgdsOtpInput>
    </>
  );
};
