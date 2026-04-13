<template>
  <PPage ref="section" css-class="page-journal">
    <ABreadcrumb class="page-journal__breadcrumbs" :items="breadcrumbs" />
    <ATitle class="page-journal__title" tag="h1"
      >Журнал абитуриента
      <sup v-if="data?.meta?.total" class="page-journal__sup">{{
        useDeclineWord(data.meta.total, ['статья', 'статьи', 'статей'])
      }}</sup></ATitle
    >

    <AChips
      :data="categories"
      is-hide-clear
      is-hide-remove
      class="page-journal__tabs"
      @click-item="handleChangeChips"
    />

    <JournalList
      v-if="data.data?.length"
      class="page-journal__list"
      :class="{ mb: !data?.meta.last_page }"
      :data="data.data"
    />
    <p v-else-if="!articlesQuery.isPending" class="page-journal__message">Ничего не найдено</p>

    <APagination
      :page="+params.page"
      :total-visible="3"
      :total="data?.meta.last_page"
      class="page-journal__pagination"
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
import { useApiJournalArticles, useApiArticleCategories } from '@/composables/api/';

const breadcrumbs = [{ title: 'Журнал абитуриента' }];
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
const articlesQuery = useApiJournalArticles(params);

await Promise.all([articleCategoriesQuery.suspense(), articlesQuery.suspense()]);

const articleCategories = computed(() => articleCategoriesQuery.data.value || []);
const data = computed(() => ({
  data: articlesQuery.data.value?.data || [],
  meta: articlesQuery.data.value?.meta || {}
}));
const refresh = () => {
  articlesQuery.refetch();
};

const categories = ref([{ slug: 'all', name: 'Все категории', active: true }, ...articleCategories.value]);

const handleChangeChips = ({ slug }) => {
  params.value.category_slug = slug === 'all' ? undefined : slug;
  params.value.page = 1;
  if (route.query?.page !== 1) {
    router.replace({ query: { page: 1 } });
  }
  categories.value = categories.value.map((el) =>
    el.slug === slug ? { ...el, active: true } : { ...el, active: false }
  );

  refresh();
};

const changePage = async (page) => {
  params.value.page = page;
  await refresh();

  useSmoothScroll(600);
};

useSeoMeta({
  title: 'Журнал (демо)',
  description: 'Демонстрационные материалы для портфолио.',
});
</script>

<style lang="scss">
.page-journal {
  &__breadcrumbs {
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      margin-top: to-rem(24);
      margin-bottom: to-rem(24);
    }
  }

  &__title {
    margin-bottom: to-rem(24);
  }

  &__tabs {
    margin-bottom: to-rem(32);

    .chips__item.active {
      background-color: var(--base-black);
    }
  }

  &__sup {
    color: var(--base-gray-80);
    font-weight: 400;
    font-size: to-rem(14);
    line-height: to-rem(22);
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
