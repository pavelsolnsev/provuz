<template>
  <section v-if="data" class="prof-card-banner">
    <ATitle tag="h1" class="prof-card-banner__title">{{ data.title }}</ATitle>

    <p v-if="description" class="prof-card-banner__description">{{ description }}</p>

    <NuxtImg
      v-if="data.image"
      :src="data.image.url"
      :alt="data.name"
      class="prof-card-banner__image"
      :preload="{ fetchPriority: 'high' }"
    />
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';

const props = defineProps({
  data: {
    type: Object,
    default: null
  }
});
const description = computed(() => {
  const findArticle = props.data?.article?.find((article) => article.block === 'Вступление');
  if (!findArticle) return;
  return findArticle.data;
});
</script>

<style lang="scss" scoped>
.prof-card-banner {
  z-index: 1;
  background-color: transparent;
  position: relative;
  padding: to-rem(16);
  border-radius: var(--border-radius-x4);
  min-height: to-rem(340);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--border-radius-x4);
    background: linear-gradient(180deg, rgba(0, 0, 12, 0.8) 0%, rgba(0, 0, 12, 0.7) 50.5%, rgba(0, 0, 12, 0.8) 100%);
  }

  @media (min-width: 768px) {
    padding: to-rem(24);
  }

  &__image {
    border-radius: var(--border-radius-x4);
    z-index: -1;
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  &__title {
    position: relative;
    color: var(--base-white);
    margin-bottom: to-rem(16);
  }

  &__description {
    position: relative;
    color: var(--base-white);
  }
}
</style>
