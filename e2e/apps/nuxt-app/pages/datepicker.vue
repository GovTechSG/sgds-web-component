<script setup lang="ts">
import "@govtechsg/sgds-web-component/components/Datepicker/index.js";
</script>

<template>
  <div class="sgds-container-sidebar sgds:py-layout-md">
    <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">
      Datepicker
    </h1>
    <div class="sgds:mt-gap-text-md">
      <sgds-datepicker size="lg" mode="single" label="Datepicker" drop="down"></sgds-datepicker>
    </div>
  </div>
</template>
