'use client';

import { SgdsTextarea } from '@govtechsg/sgds-web-component/react';

export const Textarea = () => {
  return (
    <>
      <SgdsTextarea rows={4} placeholder="Placeholder" resize="vertical" label="Textarea" size="lg"></SgdsTextarea>
    </>
  );
};
