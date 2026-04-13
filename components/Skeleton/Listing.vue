<template>
  <PPage css-class="skeleton-listing">
    <ASkeleton class="skeleton-listing__breadcrumb" />
    <ASkeleton class="skeleton-listing__title" />
    <ASkeleton v-if="viewport.isLessOrEquals('tablet')" class="skeleton-listing__filter-mobile" />

    <section class="skeleton-listing__navigation">
      <ASkeleton v-if="viewport.isGreaterThan('tablet')" class="skeleton-listing__chips" />
      <ASkeleton class="skeleton-listing__found" />
    </section>

    <section class="page-listing__content">
      <ASkeleton v-if="viewport.isGreaterThan('tablet')" class="skeleton-listing__filter" />
      <div class="page-listing__items">
        <ASkeleton class="skeleton-listing__sort" />
        <ASkeleton v-if="viewport.isGreaterThan('tablet')" class="skeleton-listing__promo" />
        <ASkeleton class="skeleton-listing__cards" />
      </div>
    </section>
  </PPage>
</template>

<script setup>
import ASkeleton from '~/components/_ui/a-skeleton.vue';
import PPage from '~/components/_ui/p-page.vue';

const viewport = useViewport();
</script>

<style lang="scss">
.skeleton-listing {
  margin-bottom: to-rem(64);

  @media (min-width: 1024px) {
    padding-inline: 0;
  }

  &__title,
  &__chips,
  &__found {
    margin-bottom: to-rem(24);
  }

  &__breadcrumbs {
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      margin-top: to-rem(24);
      margin-bottom: to-rem(24);
    }
  }

  &__breadcrumb {
    height: to-rem(19);
    margin-block: to-rem(24);
    border-radius: var(--border-radius-x2);
    width: to-rem(300);

    @media (min-width: 768px) {
      margin-bottom: to-rem(24);
    }
  }

  &__title {
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
    height: to-rem(30);

    @media (min-width: 768px) {
      height: to-rem(44);
    }
  }

  &__found {
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
    height: to-rem(24);
    width: to-rem(260);
  }

  &__navigation {
    display: flex;
    justify-content: space-between;
  }

  &__chips {
    width: to-rem(300);
    height: to-rem(28);
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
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

  &__promo {
    height: to-rem(80);
    border-radius: var(--border-radius-x2);
    margin-bottom: to-rem(24);
  }

  &__navigation {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
