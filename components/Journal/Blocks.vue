<template v-if="article?.blocks?.length">
  <section v-for="block in article.blocks" :id="`block${block.id}`" :key="block.id" class="article-blocks bg-block">
    <template v-if="block.type === 'text'">
      <component
        :is="block.data?.url ? 'a' : 'div'"
        :href="block.data?.url"
        v-bind="getLinkAttributes(block.data?.url)"
        :class="block.data?.url && 'article-blocks__link'"
      >
        <ATitle v-if="block.data?.header" class="article-blocks__title" tag="h2">{{ block.data.header }}</ATitle>
      </component>

      <client-only v-if="block.data?.content">
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="article-blocks__content" v-html="block.data.content" />
      </client-only>
    </template>

    <figure v-if="block.type === 'image'" class="article-blocks__figure">
      <NuxtImg
        class="article-blocks__image"
        :src="block?.image.url"
        :alt="block.data?.alt"
        :title="block.data?.title"
        width="288"
        height="137"
        loading="lazy"
      />
      <figcaption class="article-blocks__figcaption">{{ block.data?.copyright }}</figcaption>
    </figure>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { getLinkAttributes } from '~/composables/useExternalUrl';

const article = inject('article');
</script>

<style lang="scss">
.article-blocks {
  margin-bottom: to-rem(16);
  scroll-margin-top: to-rem(56);

  @media (min-width: 768px) {
    scroll-margin-top: to-rem(66);
  }

  @media (min-width: 1024px) {
    scroll-margin-top: to-rem(76);
  }

  &__title {
    margin-bottom: to-rem(24);
  }

  &__content {
    font-size: to-rem(14);
    line-height: to-rem(22);

    @media (min-width: 768px) {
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

    h3 {
      margin-bottom: to-rem(12);

      &:not(:first-child) {
        margin-top: to-rem(24);
      }
    }

    ul,
    ol {
      display: flex;
      flex-direction: column;
      gap: to-rem(8);
      padding-left: to-rem(16);
      margin-bottom: to-rem(24);

      @media (min-width: 768px) {
        gap: to-rem(12);
      }
    }

    ol {
      margin: to-rem(24) 0;
      list-style-type: none;
      counter-reset: ol-counter;

      li {
        counter-increment: ol-counter;

        &::before {
          content: counter(ol-counter);
          font-size: to-rem(16);
          line-height: to-rem(24);
          color: var(--base-yellow);
          font-weight: 700;
          background-color: #ff5a0014;
          padding-inline: to-rem(6);
          color: var(--base-orange);
          border-radius: to-rem(24);
          margin-right: to-rem(16);
        }
      }
    }

    ul {
      margin: to-rem(24) 0;
      padding-left: 0;
      list-style: none;

      li {
        position: relative;
        padding-left: to-rem(36);

        &::before {
          content: '';
          width: to-rem(24);
          height: to-rem(24);
          background-image: url('../../assets/icons/icon-check-blog.svg');
          background-repeat: no-repeat;
          background-size: contain;
          position: absolute;
          left: 0;
        }
      }
    }

    p:not(:last-of-type) {
      margin-bottom: to-rem(24);
    }

    a {
      color: var(--base-blue);
      font-weight: 600;
    }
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
    color: var(--base-gray-40);
    text-align: center;

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__link {
    color: var(--base-blue);
    transition: color 0.3s ease;

    &:hover {
      color: var(--base-blue-hover);
    }
  }
}
</style>
