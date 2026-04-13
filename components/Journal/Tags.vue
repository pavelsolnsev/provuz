<template>
  <ul v-if="article" class="article-tags">
    <li class="article-tags__item" itemprop="datePublished" :content="article.published_at">
      <IconContactsCalendar class="article-tags__icon" />
      {{ useDate(article.published_at) }}
    </li>
    <li class="article-tags__item">
      <IconView class="article-tags__icon" />
      {{ article.view_counts.all }}
    </li>
    <li v-if="article.reading_duration" class="article-tags__item">
      <IconTime class="article-tags__icon" />
      {{ article.reading_duration }} мин.
    </li>
  </ul>
</template>

<script setup>
import IconContactsCalendar from '~/components/_icons/IconContactsCalendar.vue';
import IconView from '~/components/_icons/IconView.vue';
import IconTime from '~/components/_icons/IconTime.vue';

const article = inject('article');
</script>

<style lang="scss">
.article-tags {
  display: flex;
  gap: to-rem(16);

  &__item {
    display: flex;
    align-items: center;
    gap: to-rem(6);
    color: var(--base-gray-80);
    font-size: to-rem(12);
    line-height: to-rem(20);
    text-wrap: nowrap;
  }

  &__icon {
    width: to-rem(14);
    height: to-rem(14);

    @media (min-width: 768px) {
      width: to-rem(16);
      height: to-rem(16);
    }

    path {
      fill: var(--base-gray-80);
    }
  }
}
</style>
