<template>
  <section class="advertise-section">
    <header class="advertise-section__header">
      <ATitle tag="h2">{{ title }}</ATitle>

      <div v-if="hasActions" class="advertise-section__buttons">
        <AButton
          class="advertise-section__button advertise-section__prev"
          size="small"
          variant="tertiary"
          @click="emit('prev')"
        >
          <IconArrow
        /></AButton>
        <AButton
          class="advertise-section__button advertise-section__next"
          size="small"
          variant="tertiary"
          @click="emit('next')"
        >
          <IconArrow class="rotate"
        /></AButton>
      </div>
    </header>

    <slot />
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import AButton from '~/components/_ui/a-button.vue';
import IconArrow from '~/components/_icons/IconArrow.vue';

defineProps({
  title: {
    type: String,
    required: true
  },
  hasActions: {
    type: Boolean,
    default: false
  }
});
const emit = defineEmits(['prev', 'next']);
</script>

<style lang="scss" scoped>
.advertise-section {
  &__header {
    margin-bottom: to-rem(24);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__buttons {
    display: flex;
    gap: to-rem(8);
  }

  &__button {
    height: to-rem(36);
    width: to-rem(36);

    @media (min-width: 1024px) {
      height: to-rem(45);
      width: to-rem(45);
    }

    &.a-button {
      background-color: var(--base-white);

      &:hover {
        background-color: var(--base-white);
      }
    }

    .rotate {
      transform: rotate(180deg);
    }
  }
}
</style>
