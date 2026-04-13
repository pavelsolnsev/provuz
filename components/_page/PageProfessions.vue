<template>
  <PPage>
    <template v-if="!$slots.body" #breadcrumbs>
      <ABreadcrumb :items="breadcrumbs" />
    </template>

    <template v-if="!$slots.body" #heading>
      <header class="professions__header">
        <ATitle tag="h1">Атлас профессий</ATitle>

        <span v-if="meta && viewport.isGreaterThan('tablet')" class="professions__total">{{
          useDeclineWord(meta.total, ['профессия', 'профессии', 'профессий'])
        }}</span>
      </header>
    </template>

    <div class="professions__mobile-filter">
      <span v-if="meta && !$slots.body" class="professions__total">{{
        useDeclineWord(meta.total, ['профессия', 'профессии', 'профессий'])
      }}</span>

      <ProfessionsMobilFilter
        :model-value="selectedCategory"
        :items="professionCategories"
        @change-filter="changeFilter"
      />
    </div>

    <div class="professions__container">
      <ProfessionsCategories
        v-show="viewport.isGreaterThan('tablet')"
        :model-value="selectedCategory"
        :items="professionCategories"
        @change-filter="changeFilter"
      />

      <div
        class="professions__list-wrapper"
        :class="{
          'full-width': $slots.body
        }"
      >
        <ProfessionsList v-if="!$slots.body" />
        <slot v-else name="body" />
      </div>
    </div>

    <APagination
      v-if="!$slots.body"
      :page="professionsParams.page || 1"
      :total-visible="3"
      :total="meta?.last_page"
      hide-url-change
      class="professions__pagination"
      @change="handleChangePage"
    />
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import { useApiProfessionCategories, useApiProfessions } from '~/composables/api';
import { DEFAULT_CATEGORIES } from '~/shared/constants';

const props = defineProps({
  isCard: {
    type: Boolean,
    default: false
  }
});

const storeApi = useApiStore();
const viewport = useViewport();

const breadcrumbs = [{ title: 'Профессии' }];

const categoriesParams = computed(() => ({
  is_active: true,
  perPage: 'all'
}));
const professionsParams = ref({
  category_slug: undefined,
  perPage: 15,
  page: 1,
  with: 'categories',
  is_active: true,
  orderBy: 'name'
});

const requests = [useApiProfessionCategories(categoriesParams).suspense()];

if (!props.isCard) {
  requests.push(useApiProfessions(professionsParams).suspense());
}

await Promise.all(requests);

const meta = computed(() => storeApi.professions?.meta);
const professionCategories = computed(() =>
  storeApi.professionCategories ? [DEFAULT_CATEGORIES, ...storeApi.professionCategories] : []
);
const selectedCategory = computed(() => {
  if (!professionsParams.value.category_slug) return DEFAULT_CATEGORIES;
  const findItem = professionCategories.value.find(
    (category) => category.slug === professionsParams.value.category_slug
  );
  if (!findItem) return DEFAULT_CATEGORIES;
  return findItem;
});

const handleChangePage = (page) => {
  professionsParams.value.page = page;
  useSmoothScroll(600);
};
const changeFilter = (slug) => {
  professionsParams.value.page = 1;
  if (slug === 'all') {
    professionsParams.value.category_slug = undefined;
    return;
  }
  professionsParams.value.category_slug = slug;
};

useSeoMeta({
  title: 'Атлас профессий (демо)',
  description: 'Демонстрационный каталог для портфолио.',
});
</script>

<style lang="scss">
.professions {
  &__mobile-filter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: to-rem(24);

    @media (min-width: 1024px) {
      display: none;
    }
  }
}
</style>

<style lang="scss" scoped>
.professions {
  &__header {
    display: flex;
    justify-content: space-between;
  }

  &__total {
    font-size: to-rem(14);
    line-height: to-rem(22);
    color: var(--base-black-light);
  }

  &__container {
    display: flex;
    gap: to-rem(24);
    margin-bottom: to-rem(32);
  }

  &__list-wrapper {
    width: 100%;

    @media (min-width: 1024px) {
      width: auto;
    }

    &.full-width {
      width: 100%;
    }
  }

  &__pagination:deep() {
    width: 100%;

    ul {
      justify-content: center;
    }
  }
}
</style>
