<template>
  <div class="license-card">
    <p class="license-card__description">{{ title }}</p>

    <div class="license-card__icon-block">
      <IconGerb class="license-card__icon" />
      <p class="font-xs license-card__icon-text">{{ number }}</p>
    </div>
  </div>
</template>

<script setup>
import IconGerb from '~/components/_icons/IconGerb.vue';

defineProps({
  title: {
    type: String,
    required: true
  },
  number: {
    type: String,
    default: null
  }
});
</script>

<style lang="scss">
.license-card {
  padding: to-rem(16);
  border-radius: var(--border-radius-x4);
  display: flex;
  flex-direction: column;
  flex-basis: 100%;
  justify-content: space-between;
  gap: to-rem(24);
  background-color: var(--base-gray-20);

  @media (min-width: 768px) {
    flex-direction: row;
  }

  &:hover {
    .license-card__icon-block {
      background-color: var(--base-blue);
    }

    svg path {
      transition: fill 0.4s ease;
      fill: var(--base-white);
    }

    .license-card__icon-text {
      color: var(--base-white);

      &::selection {
        background-color: var(--base-gray-20);
        color: var(--base-blue);
      }
    }
  }

  &__description {
    max-width: to-rem(259);
    font-weight: 500;
    font-size: to-rem(20);
    line-height: to-rem(28);

    @media (min-width: 1024px) {
      font-size: to-rem(22);
      line-height: to-rem(30);
    }
  }

  &__icon {
    width: to-rem(51);
    height: to-rem(51);

    @media (min-width: 1024px) {
      width: auto;
      height: auto;
    }

    &-block {
      padding: to-rem(9) to-rem(16);
      border-radius: var(--border-radius-x4);
      background-color: var(--base-white);
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      transition: background 0.4s ease-in-out;

      @media (min-width: 1024px) {
        padding: to-rem(12);
        max-width: to-rem(258);
      }
    }

    &-text {
      margin-top: to-rem(8);
      text-align: center;
      color: var(--base-blue);
      font-weight: 600;
      max-width: to-rem(176);
      transition: color 0.4s ease;

      @media (min-width: 1024px) {
        margin-top: to-rem(16);
      }
    }
  }
}
</style>
