<template>
  <transition name="m-skeleton" mode="out-in">
    <div class="a-skeleton" :class="classes" />
  </transition>
</template>

<script setup>
const props = defineProps({
  block: {
    type: Boolean,
    default: false
  }
});

const classes = computed(() => ({
  block: props.block
}));
</script>

<style lang="scss">
.a-skeleton {
  width: 100%;
  overflow: hidden;
  background-color: var(--base-gray-40);
  opacity: 0.5;
  animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;

  &-enter-active {
    transition: opacity 0.15s ease-out;
  }

  &-leave-active {
    transition: opacity 0.1s ease-in;
  }

  &-enter-from,
  &-leave-to {
    opacity: 0;
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 0.5;
    }
    50% {
      opacity: 0.2;
    }
  }
}
</style>
