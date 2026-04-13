<template>
  <BlogArticle @reaction="handleReaction" />
  <BlogReaction
    v-if="!viewport.isGreaterOrEquals('desktop')"
    :likes="article.vote_counts.likes"
    :dislikes="article.vote_counts.dislikes"
    @reaction="handleReaction"
  />

  <BlogRecommended :data="covertRecommendedData" />

  <div class="page-article__wrapper">
    <AButton
      v-if="viewport.isGreaterOrEquals('tablet')"
      :to="{ name: 'summary' }"
      is-link
      label="Все статьи"
      variant="n-outline"
      @click.stop
    />
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import { useApiArticles, useApiBlogArticleSlug, useApiPostArticleVote } from '@/composables/api/';

const route = useRoute();
const viewport = useViewport();
const indexStore = useIndexStore();

if (!route.params.articleSlug) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Article Slug Not Found ---',
    fatal: true
  });
}

const params = ref({
  cid: indexStore.cid,
  count_views: true,
  with: ['image', 'blocks', 'author.image', 'categories', 'vote_counts', 'view_counts'].join()
});

const articleQuery = useApiBlogArticleSlug(route.params?.articleSlug, params);
await articleQuery.suspense();
const article = computed(() => articleQuery?.data.value || []);

if (!article.value || article.value?.section !== 'summary') {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Article Not Found ---',
    fatal: true
  });
}

provide('article', article);

const recommendedParams = ref({
  category_slug: article.value?.categories?.[0]?.slug,
  perPage: 6,
  section: 'summary',
  orderBy: '-published_at',
  is_active: true,
  with: ['image', 'categories', 'vote_counts', 'view_counts'].join()
});

const recommendedQuery = useApiArticles(recommendedParams);
if (article.value?.categories?.length) {
  await recommendedQuery.suspense();
}

const recommendedData = computed(() => recommendedQuery?.data.value || []);
const covertRecommendedData = computed(() =>
  recommendedData.value ? recommendedData.value.data?.filter((el) => el.id !== article.value.id) : []
);

const { mutateAsync: postArticleVote } = useApiPostArticleVote();

const handleReaction = async (action) => {
  const result = await postArticleVote({ id: article.value.id, body: { action, cid: indexStore.cid } });
  article.value.vote_counts = result.vote_counts;
};

const articleTitle = article.value.name ? `${article.value.name} (демо)` : undefined;

useSeoMeta({
  title: articleTitle,
  description: article.value.description,
});
</script>

<style lang="scss">
.page-article {
  &__wrapper {
    display: flex;
    margin-bottom: to-rem(64);

    .a-button {
      margin-inline: auto;
      border-radius: to-rem(50);
    }
  }
}
</style>
