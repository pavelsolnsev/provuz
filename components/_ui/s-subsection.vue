<template>
  <section
    class="subsection"
    :class="{
      white: bgColor === 'white',
      indents: indents === 'medium'
    }"
  >
    <slot />
  </section>
</template>

<script setup>
defineProps({
  bgColor: {
    type: String,
    default: 'gray',
    validator(value) {
      return ['gray', 'white'].includes(value);
    }
  },
  indents: {
    type: String,
    default: 'small',
    validator(value) {
      return ['small', 'medium'].includes(value);
    }
  }
});
</script>

<style lang="scss">
.subsection {
  padding: to-rem(24);
  background-color: var(--base-gray-10);
  border-radius: var(--border-radius-x4);

  &.white {
    background-color: var(--base-white);
  }

  &.indents {
    padding: to-rem(32);
  }
}
</style>
