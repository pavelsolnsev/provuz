<template>
  <section class="page" :class="classes">
    <div class="page__container">
      <div v-if="$slots.breadcrumbs" class="page__breadcrumbs">
        <slot name="breadcrumbs"></slot>
      </div>
      <div v-if="$slots.heading" class="page__heading">
        <slot name="heading"></slot>
      </div>
      <slot></slot>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  cssClass: {
    type: String,
    default: ''
  }
});

const classes = computed(() => ({
  [`${props.cssClass}`]: !!props.cssClass
}));
</script>

<style lang="scss" scoped>
.page {
  &__breadcrumbs {
    margin-top: to-rem(16);
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-top: to-rem(16);
      margin-bottom: to-rem(16);
    }
  }

  &__heading {
    margin-bottom: to-rem(24);
  }
}
</style>
