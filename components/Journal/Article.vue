<template>
  <section class="article">
    <div class="article__block bg-block">
      <ATitle class="article__title" tag="h1">{{ article?.name }}</ATitle>

      <div class="article__tags">
        <JournalTags />
        <JournalShare />
      </div>

      <figure v-if="article?.image" class="article__figure">
        <NuxtImg
          class="article__image"
          :src="article.image.url"
          alt="Баннер"
          width="288"
          height="137"
          :preload="{ fetchPriority: 'high' }"
        />
        <figcaption v-if="article.image?.extra?.caption" class="article__figcaption">
          Фото: {{ article.image.extra.caption }}
        </figcaption>
      </figure>
    </div>

    <JournalBlocks />

    <JournalReaction v-if="viewport.isGreaterOrEquals('desktop')" @reaction="emit('reaction', $event)" />
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';

const viewport = useViewport();
const emit = defineEmits(['reaction']);
const article = inject('article');
</script>

<style lang="scss">
.article {
  display: flex;
  flex-direction: column;

  &__title {
    margin-bottom: to-rem(24);
  }

  &__block {
    margin-bottom: to-rem(16);
  }

  &__tags {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: to-rem(8);
    align-items: center;
    margin-bottom: to-rem(24);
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
      max-height: to-rem(384);
    }
  }

  &__figcaption {
    font-style: italic;
    font-weight: 300;
    font-size: to-rem(12);
    line-height: to-rem(20);
    color: var(--base-gray);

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
