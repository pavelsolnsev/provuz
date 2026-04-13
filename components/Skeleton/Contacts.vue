<script setup>
import MSkeleton from '~/components/_ui/m-skeleton.vue';
</script>

<template>
  <SkeletonOrganization>
    <div class="skeleton-contacts__wrapper">
      <MSkeleton :is-show="false" class="skeleton-contacts__list-block" block-class="skeleton-contacts__list" />
      <MSkeleton :is-show="false" class="skeleton-contacts__map-block" block-class="skeleton-contacts__map" />
    </div>
  </SkeletonOrganization>
</template>

<style lang="scss">
.skeleton-contacts {
  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: to-rem(25);
    margin-bottom: to-rem(32);

    @media (min-width: 1024px) {
      flex-direction: row;
    }
  }

  &__list {
    border-radius: var(--border-radius-x4);
    height: to-rem(563);

    @media (min-width: 1024px) {
      height: to-rem(683);
    }

    &-block {
      flex: 1;

      @media (min-width: 1024px) {
        max-width: to-rem(380);
      }
    }
  }

  &__map {
    width: 100%;
    border-radius: var(--border-radius-x4);
    height: to-rem(563);

    @media (min-width: 1024px) {
      height: to-rem(683);
    }

    &-block {
      flex: 1;
    }
  }
}
</style>
