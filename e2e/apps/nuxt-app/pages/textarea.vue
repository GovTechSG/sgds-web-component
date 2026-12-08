<script setup lang="ts">
import "@govtechsg/sgds-web-component/components/Textarea/index.js";
</script>

<template>
  <div class="sgds-container-sidebar sgds:py-layout-md">
    <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">
      Textarea
    </h1>
    <div class="sgds:mt-gap-text-md">
      <sgds-textarea rows="4" placeholder="Placeholder" resize="vertical" label="Textarea" size="lg"></sgds-textarea>
    </div>
  </div>
</template>
