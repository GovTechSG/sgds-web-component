<script setup lang="ts">
import "@govtechsg/sgds-web-component/components/OtpInput/index.js";
</script>

<template>
  <div class="sgds-container-sidebar sgds:py-layout-md">
    <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">
      OtpInput
    </h1>
    <div class="sgds:mt-gap-text-md">
      <sgds-otp-input variant="separate" length="6" label="OtpInput" size="lg"></sgds-otp-input>
    </div>
  </div>
</template>
