<template>
  <aside class="blog-panel">
    <section class="blog-panel__navigation">
      <template v-if="article?.blocks?.length">
        <ATitle class="blog-panel__title" tag="h3" size="xs">На этой странице</ATitle>

        <ul v-if="article.blocks?.length" class="blog-panel__list">
          <template v-for="block in article.blocks">
            <li v-if="block.type === 'text'" :key="block.id">
              <NuxtLink :to="{ hash: `#block${block.id}` }" class="blog-panel__link">{{ block.data.header }}</NuxtLink>
            </li>
          </template>
        </ul>
      </template>

      <div v-if="article?.categories?.length" class="blog-panel__categories">
        <ATitle class="blog-panel__title" tag="h3" size="xs">Категории</ATitle>

        <AChips class="blog-panel__chips" :data="article.categories" is-hide-clear is-hide-remove />
      </div>
    </section>

    <div v-if="article?.author" class="blog-panel__author-block">
      <ATitle class="blog-panel__title blog-panel__author-title" tag="h3" size="xs">Автор статьи</ATitle>

      <div class="blog-panel__author" itemprop="author" itemscope itemtype="https://schema.org/Person">
        <NuxtImg
          v-if="article.author.image"
          class="blog-panel__author-avatar"
          :src="article.author.image.url"
          alt="Аватар"
          width="48"
          height="48"
          itemprop="image"
          loading="lazy"
        />
        <div>
          <p class="blog-panel__author-name" itemprop="name">{{ article.author.name }}</p>
          <p v-if="authorDescription" class="blog-panel__author-description" itemprop="disambiguatingDescription">
            {{ authorDescription }}
          </p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import AChips from '~/components/_ui/a-chips.vue';
import ATitle from '~/components/_ui/a-title.vue';

const article = inject('article');

const authorDescription = computed(() => article.value?.author?.description);
</script>

<style lang="scss">
.blog-panel {
  display: flex;
  gap: to-rem(24);
  flex-direction: column-reverse;
  margin-bottom: to-rem(24);

  @media (min-width: 768px) {
    flex: 1 0 100%;
    width: 100%;
    margin-bottom: to-rem(40);
  }

  @media (min-width: 1024px) {
    flex-direction: column;
    flex: 1 0 to-rem(287);
  }

  @media (min-width: 1024px) {
    height: max-content;
  }

  &__navigation {
    background-color: var(--base-white);
    border-radius: var(--border-radius-x2);
    padding: to-rem(12);
    padding-bottom: to-rem(16);
    outline: 1px solid var(--base-gray-20);
    box-shadow: 0px 0px 24px 0px #cfcfcf40;
    width: 100%;
  }

  &__title {
    margin-bottom: to-rem(16);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
    padding-bottom: to-rem(24);
    border-bottom: 1px solid var(--base-gray-20);
    margin-bottom: to-rem(24);
  }

  &__link {
    color: var(--base-blue);
    font-size: to-rem(12);
    line-height: to-rem(16);
  }

  &__chips {
    pointer-events: none;
  }

  &__categories &__chips {
    margin-bottom: 0;
  }

  &__author {
    display: flex;
    align-items: flex-start;
    gap: to-rem(10);

    &-block {
      padding: to-rem(16);
      border-radius: var(--border-radius-x2);
      background-color: var(--base-black-light);
      color: var(--base-white);
      width: 100%;
    }

    &-title {
      padding-bottom: to-rem(16);
      border-bottom: 1px solid var(--base-gray-80);
    }

    &-name {
      font-size: to-rem(12);
      line-height: to-rem(20);
      font-weight: 600;
      margin-bottom: to-rem(4);
    }

    &-description {
      font-size: to-rem(12);
      line-height: to-rem(16);
      color: var(--base-gray-40);
    }

    &-avatar {
      width: to-rem(48);
      height: to-rem(48);
      border-radius: 50%;
    }
  }
}
</style>
