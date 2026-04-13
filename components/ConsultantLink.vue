<template>
  <a href="https://t.me/example" rel="nofollow" target="_blank" class="consultant-button">
    <div class="consultant-button__icon-wrapper">
      <IconTg is-white />
    </div>

    <span class="consultant-button__title">Консультация</span>
  </a>
</template>

<script setup>
import IconTg from '~/components/_icons/IconTg.vue';
</script>

<style lang="scss" scoped>
.consultant-button {
  position: sticky;
  bottom: to-rem(54);
  right: to-rem(20);
  z-index: 100;
  display: flex;
  align-items: center;
  padding: to-rem(4);
  padding-right: to-rem(12);
  border-radius: var(--border-radius-x3);
  background-color: var(--base-blue);
  gap: to-rem(10);
  border: none;
  margin-bottom: to-rem(20);
  cursor: pointer;
  transition: background 0.3s ease;
  float: right;
  box-shadow: 0px 0px 32px 0px var(--color-shadow);

  &:hover {
    background-color: var(--base-blue-hover);
  }

  @media (min-width: 1024px) {
    bottom: to-rem(20);
  }

  &__icon {
    // width: to-rem(25);
    // height: to-rem(24);
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: to-rem(32);
      height: to-rem(31);
      top: to-rem(6);
    }

    &-wrapper {
      padding: to-rem(2);

      @media (min-width: 768px) {
        padding: to-rem(3.3);
      }
    }
  }

  &__title {
    color: var(--base-white);
    font-size: to-rem(16);
    line-height: to-rem(24);
    font-weight: 600;
  }
}
</style>
