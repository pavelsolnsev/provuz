<script setup>
import MSkeleton from '~/components/_ui/m-skeleton.vue';
</script>

<template>
  <SkeletonOrganization>
    <MSkeleton :is-show="false" block-class="skeleton-about__subtitle" />
    <MSkeleton :is-show="false" block-class="skeleton-about__table" />
  </SkeletonOrganization>
</template>

<style lang="scss">
.skeleton-about {
  &__subtitle {
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
    height: to-rem(28);

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
      height: to-rem(38);
    }
  }

  &__table {
    border-radius: var(--border-radius-x4);
    height: to-rem(254);
  }
}
</style>
