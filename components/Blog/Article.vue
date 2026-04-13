<template>
  <ABreadcrumb class="blog-article__breadcrumbs" :items="breadcrumbs" />

  <article class="blog-article" itemscope itemtype="https://schema.org/BlogPosting">
    <div class="blog-article__container">
      <div class="blog-article__figure bg-block">
        <ATitle class="blog-article__title" tag="h1" itemprop="name">{{ article?.name }}</ATitle>

        <div class="blog-article__tags">
          <BlogTags />
          <BlogShare />
        </div>

        <figure v-if="article?.image" class="blog-article__figure">
          <NuxtImg
            class="blog-article__image"
            :src="article.image.url"
            alt="Баннер"
            width="288"
            height="137"
            itemprop="image"
            loading="lazy"
          />
          <figcaption v-if="article.image?.extra?.caption" class="blog-article__figcaption">
            {{ article.image.extra.caption }}
          </figcaption>
        </figure>
      </div>

      <div itemprop="articleBody">
        <BlogBlocks />
      </div>

      <BlogReaction v-if="viewport.isGreaterOrEquals('desktop')" @reaction="emit('reaction', $event)" />
    </div>

    <BlogPanel class="blog-article__panel" />
  </article>
</template>

<script setup>
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';

const viewport = useViewport();
const emit = defineEmits(['reaction']);
const article = inject('article');

const breadcrumbs = computed(() => [{ title: 'Обзоры и рейтинги', path: '/summary/' }, { title: article.value?.name }]);
</script>

<style lang="scss">
.blog-article {
  margin-top: to-rem(16);
  display: flex;
  flex-direction: column;

  @media (min-width: 1024px) {
    flex-direction: row-reverse;
    gap: to-rem(24);
  }

  &__breadcrumbs {
    order: -1;
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);
  }

  &__title {
    margin-bottom: to-rem(24);
  }

  &__tags {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: to-rem(8);
    align-items: center;
    margin-bottom: to-rem(24);
  }

  &__figure {
    margin-bottom: to-rem(16);
  }

  &__image {
    width: 100%;
    object-fit: cover;
    border-radius: var(--border-radius-x3);
    margin-bottom: to-rem(12);
    aspect-ratio: 16 / 9;

    @media (min-width: 768px) {
      max-height: to-rem(447);
    }

    @media (min-width: 1024px) {
      max-height: to-rem(406);
    }
  }

  &__figcaption {
    font-style: italic;
    font-weight: 300;
    font-size: to-rem(12);
    line-height: to-rem(20);
    color: var(--base-gray-40);

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__description {
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(32);

    @media (min-width: 768px) {
      margin-bottom: to-rem(40);
      font-size: to-rem(16);
      line-height: to-rem(24);
    }

    blockquote {
      margin-top: to-rem(32);
      padding: to-rem(20);
      background-color: var(--base-gray-10);
      font-size: to-rem(14);
      line-height: to-rem(20);
      font-weight: 700;
      border-radius: var(--border-radius-x4);

      @media (min-width: 768px) {
        font-size: to-rem(16);
        line-height: to-rem(24);
        background-image: url(../../public/images/quotes.webp);
        background-position: calc(100% - to-rem(20)) to-rem(20);
        background-repeat: no-repeat;
        background-size: auto 60%;
      }
    }
  }
}
</style>
