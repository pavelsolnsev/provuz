<template>
  <PPage css-class="skeleton-ege">
    <MSkeleton :is-show="false" block-class="skeleton-ege__breadcrumb" />
    <MSkeleton :is-show="false" block-class="skeleton-ege__title" />
    <MSkeleton v-if="viewport.isLessOrEquals('tablet')" :is-show="false" block-class="skeleton-ege__filter-mobile" />
    <MSkeleton :is-show="false" block-class="skeleton-ege__found" />
    <MSkeleton v-if="viewport.isGreaterThan('tablet')" :is-show="false" block-class="skeleton-ege__chips" />

    <div class="skeleton-ege__section">
      <MSkeleton v-if="viewport.isGreaterThan('tablet')" :is-show="false" block-class="skeleton-ege__filter" />

      <div class="skeleton-ege__cards">
        <MSkeleton v-for="card in useCreateRange(10)" :key="card" :is-show="false" block-class="skeleton-ege__card" />
      </div>
    </div>
  </PPage>
</template>

<script setup>
import MSkeleton from '~/components/_ui/m-skeleton.vue';
import PPage from '~/components/_ui/p-page.vue';

const viewport = useViewport();
</script>

<style lang="scss">
.skeleton-ege {
  margin-bottom: to-rem(64);

  @media (min-width: 1024px) {
    padding-inline: 0;
  }

  &__title,
  &__chips,
  &__found {
    margin-bottom: to-rem(24);
  }

  &__breadcrumb {
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      margin-top: to-rem(24);
      margin-bottom: to-rem(24);
    }
  }

  &__breadcrumb {
    height: to-rem(19);
    border-radius: var(--border-radius-x2);
    width: to-rem(300);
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
    width: to-rem(350);
  }

  &__chips {
    height: to-rem(32);
    margin-bottom: to-rem(24);
    border-radius: var(--border-radius-x4);
  }

  &__section {
    @media (min-width: 1024px) {
      display: grid;
      grid-template-columns: to-rem(260) 1fr;
      gap: to-rem(24);
    }
  }

  &__filter {
    display: none;
    border-radius: var(--border-radius-x4);
    height: to-rem(592);

    @media (min-width: 1024px) {
      display: block;
    }
  }

  &__cards {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
  }

  &__card {
    border-radius: var(--border-radius-x4);
    height: to-rem(300);
  }

  &__filter-mobile {
    height: to-rem(56);
    border-radius: var(--border-radius-x4);
    margin-bottom: to-rem(24);
  }
}
</style>
