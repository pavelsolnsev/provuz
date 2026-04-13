<template>
  <component :is="tag" class="a-title" :class="classes">
    <slot>
      {{ title }}
    </slot>
  </component>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  tag: {
    type: String,
    default: 'h1'
  },
  size: {
    type: String,
    default: ''
  }
});

const classes = computed(() => ({
  [`a-title--${props.tag}`]: props.tag,
  [`a-title--size-${props.size}`]: props.size
}));
</script>

<style lang="scss">
.a-title {
  color: var(--color-text-tertiary);
  font-weight: 700;

  // Semantic heading sizes (for SEO)
  &--h1 {
    font-weight: 800;
    font-size: to-rem(24);
    line-height: to-rem(30);
  }

  &--h2 {
    font-size: to-rem(22);
    line-height: to-rem(28);
  }

  &--h3 {
    font-size: to-rem(20);
    line-height: to-rem(26);

    @media (min-width: 1024px) {
      font-size: to-rem(26);
      line-height: to-rem(32);
    }
  }

  // Size modifiers (for design, independent of semantic tag)
  &--size-xs {
    font-size: to-rem(14);
    line-height: to-rem(20);

    @media (min-width: 1024px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
    }
  }

  &--size-sm {
    font-size: to-rem(16);
    line-height: to-rem(22);

    @media (min-width: 1024px) {
      font-size: to-rem(18);
      line-height: to-rem(24);
    }
  }

  &--size-md {
    font-size: to-rem(18);
    line-height: to-rem(24);

    @media (min-width: 1024px) {
      font-size: to-rem(22);
      line-height: to-rem(28);
    }
  }

  &--size-lg {
    font-size: to-rem(20);
    line-height: to-rem(26);

    @media (min-width: 1024px) {
      font-size: to-rem(26);
      line-height: to-rem(32);
    }
  }

  &--size-xl {
    font-size: to-rem(22);
    line-height: to-rem(28);
  }

  &--size-2xl {
    font-weight: 800;
    font-size: to-rem(24);
    line-height: to-rem(30);
  }
}
</style>
