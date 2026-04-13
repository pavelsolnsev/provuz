<template>
  <section class="banner">
    <p class="banner__title">{{ title }}</p>
    <p v-if="description" class="banner__description">{{ description }}</p>

    <div class="banner__actions">
      <slot name="actions" />
    </div>

    <NuxtImg src="/images/robot.webp" alt="Robot" class="banner__robot" :preload="{ fetchPriority: 'high' }" />
    <NuxtImg src="/images/bg_banner.webp" alt="Bg" class="banner__bg" :preload="{ fetchPriority: 'high' }" />
  </section>
</template>

<script setup>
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
.banner {
  position: relative;
  padding: to-rem(32) to-rem(16);
  background-color: var(--base-blue);
  margin-inline: to-rem(-16);
  color: var(--base-white);
  overflow: hidden;

  @media (min-width: 768px) {
    margin-inline: 0;
    border-radius: var(--border-radius-x4);
    padding: to-rem(32);
    width: 100%;
  }

  &__robot {
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 1;
    width: to-rem(320);
    height: auto;

    @media (min-width: 600px) {
      width: 60%;
    }

    @media (min-width: 1024px) {
      object-fit: contain;
    }
  }
  &__bg {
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
    font-size: to-rem(48);
    line-height: to-rem(54);
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      max-width: to-rem(705);
      font-size: to-rem(56);
      line-height: to-rem(64);
    }
  }

  &__description {
    position: relative;
    z-index: 2;
    font-weight: 700;
    font-size: to-rem(18);
    line-height: to-rem(24);

    @media (min-width: 768px) {
      font-size: to-rem(22);
      line-height: to-rem(28);
      max-width: to-rem(512);
    }
  }

  &__actions:not(:empty) {
    position: relative;
    z-index: 2;
    margin-top: to-rem(40);
    display: flex;
    gap: to-rem(12);
    flex-direction: column;

    @media (min-width: 768px) {
      margin-top: to-rem(56);
      flex-direction: row;
    }
  }
}
</style>
