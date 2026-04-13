<template>
  <div v-if="items?.length" class="prof-card-nav bg-block">
    <ATitle class="prof-card-nav__title" tag="h3" size="md">На этой странице</ATitle>

    <ul class="prof-card-nav__list">
      <li v-for="(item, index) in items" :key="item.id">
        <!-- eslint-disable vue/no-v-html -->
        <NuxtLink :to="{ hash: `#block${index + 1}` }" class="prof-card-nav__link">
          <span v-html="item.title"
        /></NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';

defineProps({
  items: {
    type: Array,
    default: () => []
  }
});
</script>

<style lang="scss">
.prof-card-nav {
  padding: to-rem(16);

  &__title {
    margin-bottom: to-rem(24);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(10);
  }

  &__link {
    color: var(--base-blue);
  }
}
</style>
