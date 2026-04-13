<template>
  <SkeletonOrganization>
    <MSkeleton :is-show="false" block-class="skeleton-spec__subtitle" />

    <div class="skeleton-spec__cards">
      <MSkeleton :is-show="false" class="skeleton-spec__card" block-class="skeleton-spec__card-block" />
      <MSkeleton :is-show="false" class="skeleton-spec__card" block-class="skeleton-spec__card-block" />
    </div>

    <MSkeleton :is-show="false" block-class="skeleton-spec__tabs" />
    <MSkeleton :is-show="false" block-class="skeleton-spec__subtitle" />
    <MSkeleton :is-show="false" block-class="skeleton-spec__table" />
  </SkeletonOrganization>
</template>
<script setup>
import MSkeleton from '~/components/_ui/m-skeleton.vue';
</script>

<style lang="scss">
.skeleton-spec {
  &__subtitle {
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
    height: to-rem(28);

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
      height: to-rem(38);
    }
  }

  &__cards {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: to-rem(48);
    margin-bottom: to-rem(48);

    @media (min-width: 1024px) {
      flex-direction: row;
    }
  }

  &__card {
    width: 100%;

    &-block {
      height: to-rem(201);
      border-radius: var(--border-radius-x4);

      @media (min-width: 1024px) {
        height: to-rem(190);
      }
    }
  }

  &__tabs {
    margin-bottom: to-rem(48);
    height: to-rem(37);
    max-width: 60%;

    @media (min-width: 1024px) {
      height: to-rem(58);
    }
  }

  &__table {
    margin-bottom: to-rem(64);
    height: to-rem(1000);
    border-radius: var(--border-radius-x4);
  }
}
</style>
