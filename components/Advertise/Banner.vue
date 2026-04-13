<template>
  <section class="adv-banner">
    <ATitle tag="h1" class="adv-banner__title">{{ title }}</ATitle>
    <p v-if="description" class="adv-banner__description">{{ description }}</p>

    <NuxtImg
      src="/images/bg_magnifier.webp"
      alt="Magnifier"
      class="adv-banner__magnifier"
      :preload="{ fetchPriority: 'high' }"
    />
    <NuxtImg src="/images/bg_banner.webp" alt="Bg" class="adv-banner__bg" :preload="{ fetchPriority: 'high' }" />
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';

defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: null
  }
});
</script>

<style lang="scss">
.adv-banner {
  position: relative;
  padding: to-rem(16);
  background-color: var(--base-blue);
  color: var(--base-white);
  border-radius: var(--border-radius-x4);

  @media (min-width: 768px) {
    padding: to-rem(32);
    width: 100%;
  }

  @media (min-width: 1024px) {
    padding: to-rem(24);
    min-height: to-rem(168);
  }

  &__magnifier {
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 1;
    width: to-rem(144);
    height: auto;

    @media (min-width: 768px) {
      width: to-rem(207);
    }

    @media (min-width: 1024px) {
      width: to-rem(209);
    }
  }

  &__bg {
    border-radius: var(--border-radius-x4);
    overflow: hidden;
    position: absolute;
    object-fit: cover;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__title {
    position: relative;
    z-index: 2;
    font-weight: 800;
    font-size: to-rem(24);
    line-height: to-rem(30);
    margin-bottom: to-rem(16);

    @media (min-width: 768px) {
      margin-bottom: to-rem(24);
    }
  }

  &__description {
    position: relative;
    z-index: 1;
    font-weight: 500;
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(106);

    @media (min-width: 768px) {
      margin-bottom: to-rem(0);
      max-width: 80%;
    }
  }
}
</style>
