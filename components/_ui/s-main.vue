<template>
  <section class="s-main l-default" :class="{ 'l-default--nopadding': noPadding }">
    <slot />
  </section>
</template>

<script setup>
defineProps({
  noPadding: {
    type: Boolean,
    default: false
  }
});
</script>

<style lang="scss" scoped>
.s-main {
  position: relative;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
}
</style>
