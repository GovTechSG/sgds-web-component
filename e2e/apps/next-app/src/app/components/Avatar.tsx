'use client';

import { SgdsAvatar, SgdsIcon } from '@govtechsg/sgds-web-component/react';

export const Avatar = () => {
  return (
    <>
      <SgdsAvatar size="md" tone="white" statusPosition="top-right">
        <SgdsIcon slot="icon" name="placeholder" size="md"></SgdsIcon>
      </SgdsAvatar>
    </>
  );
};
