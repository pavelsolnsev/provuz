<template>
  <svg xmlns="http://www.w3.org/2000/svg" :width="width" :height="height" fill="none">
    <path :stroke="color" stroke-linecap="round" stroke-width="2" d="m10 10 6 6m6 6-6-6m0 0 6-6m-6 6-6 6" />
  </svg>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: '#111111'
  },
  width: {
    type: String,
    default: '32'
  },
  height: {
    type: String,
    default: '32'
  }
});
</script>
