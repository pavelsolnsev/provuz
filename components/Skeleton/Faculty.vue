<script setup>
import MSkeleton from '~/components/_ui/m-skeleton.vue';
</script>

<template>
  <SkeletonOrganization>
    <div class="skeleton-faculty__cards">
      <MSkeleton v-for="card in useCreateRange(10)" :key="card" :is-show="false" block-class="skeleton-faculty__card" />
    </div>

    <MSkeleton :is-show="false" block-class="skeleton-faculty__pagination" />
  </SkeletonOrganization>
</template>

<style lang="scss">
.skeleton-faculty {
  &__cards {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
    margin-bottom: to-rem(32);
  }

  &__card {
    border-radius: var(--border-radius-x4);
    height: to-rem(334);

    @media (min-width: 1024px) {
      height: to-rem(208);
    }
  }

  &__pagination {
    margin-inline: auto;
    border-radius: var(--border-radius-x3);
    max-width: to-rem(300);
    height: to-rem(40);
    margin-bottom: to-rem(64);
  }
}
</style>
