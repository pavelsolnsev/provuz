<template>
  <article class="blog-card">
    <NuxtImg :src="plugImage" width="288" height="140" :alt="title" loading="lazy" class="blog-card__image" />

    <AChips class="blog-card__chips" :data="chips" is-hide-clear is-hide-remove />

    <NuxtLink :to="{ name: 'summary-articleSlug', params: { articleSlug } }">
      <ATitle class="blog-card__title" :tag="tag" size="md">{{ title }}</ATitle>
    </NuxtLink>

    <p class="blog-card__description">{{ description.slice(0, 300) }}</p>

    <footer class="blog-card__footer">
      <time class="blog-card__date" :datetime="date">{{ useDate(date) }}</time>

      <div class="blog-card__info">
        <div class="blog-card__tag">
          <IconView class="blog-card__icon blog-card__icon-view" />
          {{ views }}
        </div>
        <div class="blog-card__tag">
          <IconThumbUp class="blog-card__icon blog-card__icon-thumb" />
          <span class="blog-card__icon-view">{{ likes }}</span>
          <IconThumbDown class="blog-card__icon blog-card__icon-thumb" />
          {{ dislikes }}
        </div>
      </div>
    </footer>
  </article>
</template>

<script setup>
import AChips from '~/components/_ui/a-chips.vue';
import ATitle from '~/components/_ui/a-title.vue';
import IconView from '~/components/_icons/IconView.vue';
import IconThumbUp from '~/components/_icons/IconThumbUp.vue';
import IconThumbDown from '~/components/_icons/IconThumbDown.vue';

const props = defineProps({
  image: {
    type: String,
    default: null
  },
  chips: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: null
  },
  description: {
    type: String,
    default: null
  },
  date: {
    type: [Date, String],
    default: null
  },
  views: {
    type: [String, Number],
    default: null
  },
  likes: {
    type: [String, Number],
    default: null
  },
  dislikes: {
    type: [String, Number],
    default: null
  },
  articleSlug: {
    type: String,
    default: null
  },
  tag: {
    type: String,
    default: 'h2'
  }
});

const plugImage = props.image || '/images/article_plug.webp';
</script>

<style lang="scss">
.blog-card {
  display: flex;
  flex-direction: column;
  gap: to-rem(16);
  background-color: var(--base-white);
  padding: to-rem(16);
  padding-bottom: to-rem(20);
  border-radius: var(--border-radius-x2);
  outline: 1px solid var(--base-gray-20);
  box-shadow: 0px 0px 24px 0px #cfcfcf40;

  &:hover &__title {
    transition: color 0.3s ease;
    color: var(--base-blue);
  }

  &__image {
    border-radius: var(--border-radius-x3);
    width: 100%;
    object-fit: cover;
    height: to-rem(140);

    @media (min-width: 768px) {
      height: to-rem(165);
      width: 100%;
    }
  }

  &__chips {
    margin-bottom: 0;
    pointer-events: none;
  }

  &__description {
    margin-top: auto;
    position: relative;
    font-size: to-rem(12);
    line-height: to-rem(20);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__date {
    color: var(--base-gray-60);
    font-size: to-rem(12);
    line-height: to-rem(20);
  }

  &__info {
    display: flex;
    gap: to-rem(4);

    @media (min-width: 768px) {
      gap: to-rem(6);
    }
  }

  &__tag {
    display: flex;
    align-items: center;
    border-radius: var(--border-radius-x1);
    padding: to-rem(4);
    background-color: var(--base-gray-10);
    color: var(--base-gray-60);
    font-size: to-rem(12);
    line-height: to-rem(20);

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__icon {
    @media (min-width: 768px) {
      width: to-rem(14);
      height: to-rem(14);
    }

    &-view {
      margin-right: to-rem(6);
    }

    &-thumb {
      margin-right: to-rem(3);
    }
  }
}
</style>
