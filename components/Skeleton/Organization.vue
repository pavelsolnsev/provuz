<script setup>
import MSkeleton from '~/components/_ui/m-skeleton.vue';
import PPage from '~/components/_ui/p-page.vue';
</script>

<template>
  <PPage css-class="skeleton-org">
    <MSkeleton :is-show="false" block-class="skeleton-org__breadcrumb" />
    <MSkeleton :is-show="false" block-class="skeleton-org__banner" />
    <MSkeleton :is-show="false" block-class="skeleton-org__nav" />
    <MSkeleton :is-show="false" class="skeleton-org__title-wrapper" block-class="skeleton-org__title" />

    <slot />
  </PPage>
</template>

<style lang="scss">
.skeleton-org {
  &__breadcrumb {
    height: to-rem(19);
    margin-block: to-rem(24);
    border-radius: var(--border-radius-x2);
    width: to-rem(300);

    @media (min-width: 768px) {
      margin-bottom: to-rem(24);
    }
  }

  &__banner {
    margin-inline: to-rem(-16);
    height: to-rem(347);
    margin-bottom: to-rem(32);

    @media (min-width: 768px) {
      margin-inline: 0;
      border-radius: var(--border-radius-x4);
      height: to-rem(467);
      margin-bottom: to-rem(50);
    }

    @media (min-width: 1024px) {
      height: to-rem(407);
    }
  }

  &__nav {
    border-radius: to-rem(100);
    height: to-rem(48);
    margin-bottom: to-rem(48);

    @media (min-width: 1024px) {
      height: to-rem(66);
    }
  }

  &__title {
    border-radius: var(--border-radius-x4);
    height: to-rem(30);

    @media (min-width: 1024px) {
      height: to-rem(44);
    }

    &-wrapper {
      margin-bottom: to-rem(32);
      padding-bottom: to-rem(32);
      border-bottom: to-rem(1) solid var(--base-gray-20);
    }
  }

  &__subtitle {
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
    height: to-rem(28);

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
      height: to-rem(38);
    }
  }
}
</style>
