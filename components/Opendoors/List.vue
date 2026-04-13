<template>
  <div v-if="items?.length" class="opendoors-list">
    <template v-for="(item, index) in items" :key="item.id">
      <OpendoorsCard :data="item" class="opendoors-list__item" />
      <div v-if="index === 2 && showQuiz" class="opendoors-list__quiz">
        <QuizInline />
      </div>
    </template>
  </div>
</template>

<script setup>
import QuizInline from '~/components/QuizInline.vue';

defineProps({
  items: {
    type: Array,
    default: () => {
      return [];
    }
  },
  showQuiz: {
    type: Boolean,
    default: true
  }
});
</script>

<style lang="scss" scoped>
.opendoors-list {
  display: flex;
  flex-direction: column;
  gap: to-rem(12);

  @media (min-width: 1024px) {
    gap: to-rem(16);
  }

  &__quiz {
    margin-top: to-rem(4);
  }
}
</style>
