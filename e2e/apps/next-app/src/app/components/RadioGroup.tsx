'use client';

import { SgdsRadioGroup, SgdsRadio } from '@govtechsg/sgds-web-component/react';

export const RadioGroup = () => {
  return (
    <>
      <SgdsRadioGroup label="RadioGroup" size="lg">
        <SgdsRadio size="lg">
          Radio content
        </SgdsRadio>
      </SgdsRadioGroup>
    </>
  );
};
