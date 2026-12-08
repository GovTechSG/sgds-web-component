'use client';

import { SgdsAvatarGroup, SgdsAvatar } from '@govtechsg/sgds-web-component/react';

export const AvatarGroup = () => {
  return (
    <>
      <SgdsAvatarGroup>
        <SgdsAvatar variant="initials" initials="A1" tone="purple"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A2" tone="green"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A3" tone="red"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A4" tone="yellow"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A5" tone="purple"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A6" tone="cyan"></SgdsAvatar>
      </SgdsAvatarGroup>
    </>
  );
};
