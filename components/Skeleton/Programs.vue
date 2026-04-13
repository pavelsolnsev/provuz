<template>
  <SkeletonOrganization>
    <MSkeleton :is-show="false" block-class="skeleton-programs__found" />
    <MSkeleton
      v-if="viewport.isLessOrEquals('tablet')"
      :is-show="false"
      block-class="skeleton-programs__filter-mobile"
    />
    <MSkeleton v-if="viewport.isGreaterThan('tablet')" :is-show="false" block-class="skeleton-programs__chips" />

    <div class="skeleton-programs__section">
      <MSkeleton v-if="viewport.isGreaterThan('tablet')" :is-show="false" block-class="skeleton-programs__filter" />
      <MSkeleton :is-show="false" block-class="skeleton-programs__cards" />
    </div>
  </SkeletonOrganization>
</template>

<script setup>
import MSkeleton from '~/components/_ui/m-skeleton.vue';

const viewport = useViewport();
</script>

<style lang="scss">
.skeleton-programs {
  &__chips,
  &__found {
    margin-bottom: to-rem(24);
  }

  &__chips {
    height: to-rem(32);
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
  }

  &__found {
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
    height: to-rem(24);
    width: to-rem(350);
  }

  &__section {
    @media (min-width: 1024px) {
      display: grid;
      grid-template-columns: to-rem(216) 1fr;
      gap: to-rem(24);
    }
  }

  &__filter {
    display: none;
    border-radius: var(--border-radius-x4);
    height: to-rem(888);

    @media (min-width: 1024px) {
      display: grid;
      grid-template-columns: to-rem(216) 1fr;
      gap: to-rem(24);
    }
  }

  &__cards {
    border-radius: var(--border-radius-x2);
    height: to-rem(1200);
  }

  &__filter-mobile {
    height: to-rem(56);
    border-radius: var(--border-radius-x4);
    margin-bottom: to-rem(24);
  }
}
</style>
