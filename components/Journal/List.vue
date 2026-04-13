<template>
  <ul v-if="data?.length" class="journal-list">
    <li v-for="item in data" :key="item.id" class="journal-list__item">
      <JournalCard
        :title="item.name"
        :date="item.published_at"
        :description="item.description"
        :article-slug="item.slug"
        :chips="item.categories"
        :image="item?.image?.url"
        :views="item.view_counts.all"
        :likes="item.vote_counts.likes"
        :dislikes="item.vote_counts.dislikes"
      />
    </li>
  </ul>
</template>

<script setup>
defineProps({
  data: {
    type: Array,
    required: true,
    default: () => []
  }
});
</script>

<style lang="scss">
.journal-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(to-rem(260), 1fr));
  gap: to-rem(16);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    align-items: stretch;
  }

  &__item {
    display: flex;
  }
}
</style>
