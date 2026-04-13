<template>
  <NuxtLink v-if="data" :to="{ name: 'prof-profSlug', params: { profSlug: data.slug } }" class="prof-card">
    <picture class="prof-card__picture">
      <source :srcset="data?.image?.url" type="image/webp" />
      <NuxtImg :src="data?.image?.url" :alt="data?.name" loading="lazy" class="prof-card__picture-image"
    /></picture>

    <footer class="prof-card__footer">
      <div v-if="data.categories?.length" class="prof-card__category">{{ data.categories[0].name }}</div>
      <ATitle tag="h2" class="prof-card__title">{{ data.name }}</ATitle>
    </footer>
  </NuxtLink>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';

defineProps({
  data: { type: Object, default: null }
});
</script>

<style lang="scss" scoped>
.prof-card {
  border-radius: var(--border-radius-x2);
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--base-white);

  &__picture {
    &-image {
      border-top-left-radius: var(--border-radius-x2);
      border-top-right-radius: var(--border-radius-x2);
      width: 100%;
      height: to-rem(160);
      object-fit: cover;
    }
  }

  &__footer {
    position: relative;
    bottom: to-rem(10);
    padding: to-rem(16);
    background-color: var(--base-white);
    border-radius: var(--border-radius-x2);
    display: flex;
    flex-direction: column;
    border: to-rem(1) solid var(--base-gray-10);
    border-bottom: none;
    flex: 1;
  }

  &__category {
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(16);
    color: var(--base-blue-secondary);
  }

  &__title {
    font-size: to-rem(18);
    line-height: to-rem(24);
  }
}
</style>
