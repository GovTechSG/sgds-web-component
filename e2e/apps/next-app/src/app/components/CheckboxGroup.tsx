'use client';

import { SgdsCheckboxGroup, SgdsCheckbox } from '@govtechsg/sgds-web-component/react';

export const CheckboxGroup = () => {
  return (
    <>
      <SgdsCheckboxGroup label="CheckboxGroup" size="lg">
        <SgdsCheckbox ariaLabel="Checkbox" label="Checkbox" size="lg">
          Checkbox content
        </SgdsCheckbox>
      </SgdsCheckboxGroup>
    </>
  );
};
