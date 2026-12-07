<script setup lang="ts">
import "@govtechsg/sgds-web-component/components/Avatar/index.js";
</script>

<template>
  <div class="sgds-container-sidebar sgds:py-layout-md">
    <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">
      Avatar
    </h1>
    <div class="sgds:mt-gap-text-md">
      <sgds-avatar variant="icon" size="md" color="white" status-position="top-right">
        <sgds-icon slot="icon" name="placeholder" size="md"></sgds-icon>
      </sgds-avatar>
    </div>
  </div>
</template>
