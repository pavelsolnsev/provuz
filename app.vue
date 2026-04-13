<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <VueQueryDevtools button-position="bottom-left" />
</template>

<script setup>
import { VueQueryDevtools } from '@tanstack/vue-query-devtools';
</script>
