<template>
  <article class="distance-learning-card">
    <div class="distance-learning-card__container">
      <NuxtLink :to="link" :prefetch="false" class="distance-learning-card__link" />
      <NuxtImg :src="logo" :alt="alt" class="distance-learning-card__logo" loading="lazy" />
    </div>
    <span v-if="shortName" class="distance-learning-card__short-name">{{ shortName }}</span>
  </article>
</template>

<script setup>
defineProps({
  logo: {
    type: String,
    default: '/images/org_logo.webp'
  },
  alt: {
    type: String,
    default: 'Организация'
  },
  link: {
    type: [String, Object],
    default: null
  },
  shortName: {
    type: String,
    default: null
  }
});
</script>

<style lang="scss">
.distance-learning-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: to-rem(138);

  @media (min-width: 768px) {
    width: to-rem(178);
  }

  @media (min-width: 1280px) {
    width: to-rem(181);
  }

  &__container {
    position: relative;
    width: inherit;
    aspect-ratio: 1/1;
    border-radius: var(--border-radius-x4);
    border: to-rem(1) solid var(--base-gray-20);
    background-color: var(--base-white);
    display: flex;
    justify-content: center;
    align-items: center;
    user-select: none;
  }

  &__link {
    position: absolute;
    inset: 0;
  }

  &__logo {
    height: to-rem(94);
  }

  &__short-name {
    margin-top: to-rem(10);
    text-align: center;
    max-width: to-rem(138);
    color: var(--base-gray-80);
    font-size: to-rem(12);
    line-height: to-rem(20);

    @media (min-width: 768px) {
      max-width: to-rem(178);
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }
}
</style>
