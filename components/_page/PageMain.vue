<template>
  <MainBanner class="page-main__banner" />
  <MainStatistics class="page-main__statistics" />
  <LazyMainDistanceLearning hydrate-on-visible class="page-main__dist-learning" />
  <LazyMainLend hydrate-on-visible class="page-main__lend" />
  <LazyMainJournals hydrate-on-visible class="page-main__journals" />
  <LazyMainReviews hydrate-on-visible class="page-main__reviews" />
</template>

<script setup></script>

<style lang="scss">
.page-main {
  &__banner {
    // margin-top: to-rem(56);
    margin-bottom: to-rem(32);

    @media (min-width: 768px) {
      // margin-top: to-rem(82);
      margin-bottom: to-rem(48);
    }

    @media (min-width: 600px) {
      margin-top: to-rem(16);
    }
  }

  &__statistics,
  &__dist-learning,
  &__lend,
  &__journals,
  &__reviews {
    margin-bottom: to-rem(40);

    @media (min-width: 768px) {
      margin-bottom: to-rem(64);
    }
  }
}
</style>
