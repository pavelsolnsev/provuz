<template>
  <PPage ref="section" class="page-blog">
    <template #breadcrumbs>
      <ABreadcrumb :items="breadcrumbs" />
    </template>

    <template #heading>
      <ATitle tag="h1"
        >Обзоры и рейтинги
        <sup v-if="data?.meta?.total" class="page-blog__sup">{{
          useDeclineWord(data.meta.total, ['статья', 'статьи', 'статей'])
        }}</sup></ATitle
      >
    </template>

    <AChips class="page-blog__chips" :data="categories" is-hide-clear is-hide-remove @click-item="handleChangeChips" />

    <p v-if="!data.data?.length" class="page-blog__message">Ничего не найдено</p>
    <BlogList v-else class="page-blog__list" :class="{ mb: !data?.meta.last_page }" :data="data.data" />

    <APagination
      :page="+params.page"
      :total-visible="3"
      :total="data?.meta.last_page"
      class="page-blog__pagination"
      @change="changePage"
    />
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';
import AChips from '~/components/_ui/a-chips.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import { useApiBlogArticles, useApiArticleCategories } from '@/composables/api/';

const breadcrumbs = [{ title: 'Обзоры и рейтинги' }];
const route = useRoute();
const router = useRouter();

const params = ref({
  page: route.query?.page || 1,
  perPage: 12,
  orderBy: '-published_at',
  is_active: true,
  section: route.name,
  with: ['image', 'categories', 'vote_counts', 'view_counts'].join()
});

const articleCategoriesQuery = useApiArticleCategories();
const articlesQuery = useApiBlogArticles(params);

await Promise.all([articleCategoriesQuery.suspense(), articlesQuery.suspense()]);

const articleCategories = computed(() => articleCategoriesQuery.data.value || []);
const data = computed(() => ({
  data: articlesQuery.data.value?.data || [],
  meta: articlesQuery.data.value?.meta || {}
}));
const refresh = () => {
  articlesQuery.refetch();
};

const categories = ref([{ id: 0, name: 'Все категории', active: true }, ...articleCategories.value]);
const isSummary = computed(() => route.name === 'summary');

const handleChangeChips = (item) => {
  categories.value = categories.value.map((el) =>
    el.id === item.id ? { ...el, active: true } : { ...el, active: false }
  );
  params.value.category_slug = item.slug;
  params.value.page = 1;
  if (route.query?.page !== 1) {
    router.replace({ query: { page: 1 } });
  }

  refresh();
};

const changePage = async (page) => {
  params.value.page = page;
  await refresh();

  useSmoothScroll(600);
};

useSeoMeta({
  title: isSummary.value ? 'Обзоры и рейтинги (демо)' : 'Журнал (демо)',
  // eslint-disable-next-line
  description: isSummary.value
    ? `Кратко и по существу про ключевые параметры поступления — демо-текст для портфолио.`
    : `Обзоры и статьи — демо-контент для портфолио.`,
});
</script>

<style lang="scss">
.page-blog {
  &__sup {
    color: var(--base-gray-80);
    font-weight: 400;
    font-size: to-rem(14);
    line-height: to-rem(22);
  }

  &__chips {
    margin-bottom: to-rem(32);

    .chips__item.active {
      background-color: var(--base-black);
    }
  }

  &__list {
    margin-bottom: to-rem(32);

    @media (min-width: 1280px) {
      margin-bottom: to-rem(40);
    }

    &.mb {
      margin-bottom: to-rem(48);

      @media (min-width: 768px) {
        margin-bottom: to-rem(64);
      }
    }
  }

  &__message {
    font-weight: 500;
    font-size: to-rem(24);
    line-height: to-rem(32);
    margin-bottom: to-rem(60);

    @media (min-width: 768px) {
      font-size: to-rem(32);
      line-height: to-rem(40);
    }
  }

  &__pagination {
    width: 100%;
    margin-bottom: to-rem(48);

    @media (min-width: 768px) {
      margin-bottom: to-rem(64);
    }

    ul {
      justify-content: center;
    }
  }
}
</style>
