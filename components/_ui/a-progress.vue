<template>
  <div class="a-progress">
    <div class="a-progress__line" :style="getWidth" />
  </div>
</template>

<script setup>
const props = defineProps({
  currentStep: {
    type: [Number, String],
    default: 0
  },
  pages: {
    type: [Number, String],
    default: 1
  }
});
const getWidth = computed(() => `width: ${Math.round((Number(props.currentStep) / Number(props.pages)) * 100)}%`);
</script>

<style lang="scss">
.a-progress {
  position: relative;
  z-index: 2;
  width: 100%;
  height: to-rem(7);
  border-radius: var(--border-radius-x4);
  background-color: var(--base-gray-20);

  &__line {
    transition: width 0.3s ease-in;
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    background-color: var(--base-blue);
    z-index: 1;
    border-radius: inherit;
    max-width: 100%;
  }
}
</style>
