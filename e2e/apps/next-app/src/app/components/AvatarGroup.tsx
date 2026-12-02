'use client';

import { SgdsAvatarGroup, SgdsAvatar } from '@govtechsg/sgds-web-component/react';

export const AvatarGroup = () => {
  return (
    <>
      <SgdsAvatarGroup>
        <SgdsAvatar variant="initials" initials="A1" color="brand"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A2" color="blue"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A3" color="green"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A4" color="red"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A5" color="purple"></SgdsAvatar>
        <SgdsAvatar variant="initials" initials="A6" color="cyan"></SgdsAvatar>
      </SgdsAvatarGroup>
    </>
  );
};
