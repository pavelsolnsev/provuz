<template>
  <article
    class="statistic-card"
    :style="{
      backgroundImage: `url(images/statistic/${icon}.webp)`
    }"
  >
    <div class="statistic-card__count">{{ useCost(count, true) }}</div>

    <p class="statistic-card__name">{{ name }}</p>
  </article>
</template>

<script setup>
defineProps({
  name: {
    type: String,
    default: null,
    required: true
  },
  count: {
    type: [Number, String],
    default: null
  },
  icon: {
    type: String,
    default: null
  }
});
</script>

<style lang="scss">
.statistic-card {
  height: to-rem(140);
  background-color: var(--base-gray-10);
  border-radius: var(--border-radius-x4);
  background-repeat: no-repeat;
  background-position: right bottom;
  background-size: to-rem(100);
  transition: background 0.3s ease-in;
  padding: to-rem(20);
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (min-width: 768px) {
    background-size: to-rem(130);
    height: to-rem(200);
  }

  &:hover {
    background-color: var(--base-blue);

    .statistic-card__count,
    .statistic-card__name {
      color: var(--base-white);
    }
  }

  &__count {
    font-size: to-rem(24);
    line-height: to-rem(30);
    font-weight: 800;
    transition: color 0.3 ease-in;

    @media (min-width: 768px) {
      font-size: to-rem(34);
      line-height: to-rem(40);
    }
  }

  &__name {
    font-weight: 600;
    font-size: to-rem(14);
    line-height: to-rem(22);
    color: var(--base-gray-80);
    transition: color 0.3 ease-in;
    width: 57%;

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
    }
  }
}
</style>
