<template>
  <aside v-if="article?.vote_counts" class="article-reaction">
    <ATitle tag="h3" size="md">Была ли полезна статья?</ATitle>

    <div class="article-reaction__actions">
      <button
        :class="{ active: article.vote_counts.likes && reaction === 'like' }"
        class="article-reaction__button"
        @click="handleReaction('like')"
      >
        <IconThumbUp />
        {{ article.vote_counts.likes }}
      </button>
      <button
        :class="{ active: article.vote_counts.dislikes && reaction === 'dislike' }"
        class="article-reaction__button"
        @click="handleReaction('dislike')"
      >
        <IconThumbDown />
        {{ article.vote_counts.dislikes }}
      </button>
    </div>
  </aside>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import IconThumbUp from '~/components/_icons/IconThumbUp.vue';
import IconThumbDown from '~/components/_icons/IconThumbDown.vue';

const emit = defineEmits(['reaction']);
const article = inject('article');

const reaction = ref(null);

const handleReaction = (action) => {
  if (action === reaction.value) {
    reaction.value = null;
  } else {
    reaction.value = action;
  }

  emit('reaction', action);
};
</script>

<style lang="scss">
.article-reaction {
  background-color: var(--base-gray-20);
  border-radius: var(--border-radius-x2);
  border: 1px solid var(--color-border);
  padding: to-rem(24) to-rem(36);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: to-rem(16);
  margin-bottom: to-rem(40);

  @media (min-width: 768px) {
    margin-bottom: to-rem(48);
    flex-direction: row;
    gap: to-rem(24);
    padding: to-rem(24) to-rem(36);
  }

  &__actions {
    display: flex;
    gap: to-rem(8);
  }

  &__button {
    background-color: var(--base-white);
    padding: to-rem(9) to-rem(16);
    border-radius: var(--border-radius-x2);
    border: none;
    display: flex;
    gap: to-rem(8);
    font-size: to-rem(14);
    line-height: to-rem(22);
    font-weight: 500;
    transition: background 0.3s ease;
    cursor: pointer;
    align-items: center;
    color: var(--base-gray-40);

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
    }

    &:hover {
      background-color: var(--base-blue);
      color: var(--base-white);

      svg path {
        fill: var(--base-white);
      }
    }

    &.active {
      background-color: var(--base-blue);
      color: var(--base-white);

      svg path {
        fill: var(--base-white);
      }
    }

    svg {
      flex-shrink: 0;
      width: to-rem(14);
      height: to-rem(14);

      @media (min-width: 768px) {
        width: to-rem(16);
        height: to-rem(16);
      }
    }
  }
}
</style>
