<template>
  <PPage css-class="page-listing">
    <template #breadcrumbs>
      <ABreadcrumb :items="breadcrumbs" />
    </template>

    <template #heading>
      <ListingTitle />
    </template>

    <section class="page-listing__navigation">
      <div class="page-listing__navigation-left">
        <ASkeleton v-if="filterPending" class="page-listing__skeleton-chips" />
        <ListingChips v-else class="page-listing__chips" :type="type" />
      </div>

      <div class="page-listing__navigation-right">
        <ASkeleton v-if="listingPending" class="page-listing__skeleton-found" />
        <ListingFound
          v-else
          :total="storeApi.listingMeta.total"
          :programs="storeApi.listingMeta.total_programs"
          class="page-listing__found"
        />

        <div class="page-listing__mobile-filter">
          <ASkeleton v-if="filterPending" class="page-listing__skeleton-mobil-filter" />
          <ListingMobilFilter
            v-else
            :zero-filters="zeroFilters"
            is-hide-zero
            @change="filterChange"
            @clear="filterReset"
          />
        </div>
      </div>
    </section>

    <section class="page-listing__content">
      <template v-if="viewport.isGreaterThan('tablet')">
        <ASkeleton v-if="filterPending" class="page-listing__skeleton-filter" />
        <ListingFilter
          v-else
          class="page-listing__filter"
          :type="type"
          :zero-filters="zeroFilters"
          is-hide-zero
          @change="filterChange"
        />
      </template>

      <div class="page-listing__items">
        <ASkeleton v-if="listingPending" class="page-listing__skeleton-list" />
        <ListingList
          v-else-if="storeApi.listingData.length"
          :items="storeApi.listingData"
          :promos="promosData"
          :pending="listingPending"
          :pending-promo="promoLoading"
        />
        <p v-else class="page-listing__message">Ничего не найдено</p>

        <ASkeleton v-if="listingPending" class="page-listing__skeleton-pagination" />
        <APagination
          v-else
          :page="route.query?.page || 1"
          :total-visible="3"
          :total="storeApi.listingMeta.last_page"
          sorted
          class="page-listing__pagination"
          @change="handleChangePage"
        />
      </div>
    </section>

    <ASkeleton v-if="listingPending && currentPage === 1" class="page-listing__skeleton-seo" />
    <LazyListingSeo v-else-if="currentPage === 1" class="page-listing__seo" hydrate-on-visible />
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ASkeleton from '~/components/_ui/a-skeleton.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import { useApiStore } from '~/store/api';
import { useIndexStore } from '~/store/index';
import { useFilterStore } from '~/store/filter';
import { FILTER_ORDER_ATTRIBUTES } from '@/shared/constants';
import { useApiMainListingPage, useApiFilterDisOrganizations } from '@/composables/api/';
import { useApiPromoCampaigns } from '@/composables/api/';

const props = defineProps({
  type: {
    type: String,
    default: 'university'
  }
});

const viewport = useViewport();
const storeIndex = useIndexStore();
const storeApi = useApiStore();
const storeFilter = useFilterStore();

const route = useRoute();
const router = useRouter();

const zeroFilters = computed(() => ({
  base: filterDisQuery.data.value?.base_slug || undefined,
  level: filterDisQuery.data.value?.level_slug || undefined,
  group: filterDisQuery.data.value?.direction_slug || undefined,
  spec: filterDisQuery.data.value?.okso_code || undefined,
  form: filterDisQuery.data.value?.form_slug || undefined,
  budget: filterDisQuery.data.value?.is_budget || undefined,
  state: filterDisQuery.data.value?.is_state || undefined,
  mil: filterDisQuery.data.value?.has_military || undefined,
  atvuz: filterDisQuery.data.value?.at_vuz || undefined,
  host: filterDisQuery.data.value?.has_hostel || undefined
}));

// computed
// Используем route.path вместо storeIndex.path для избежания race condition при навигации
const currentPath = computed(() => route.path.split('/')[1] || '');

const breadcrumbs = computed(() =>
  [
    {
      title: `${storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : ''} России`,
      path:
        Object.keys(route.query).length ||
        (storeIndex.subject &&
          !!Object.keys(storeIndex.subject).length &&
          storeIndex.subject.slug !== 'moskva' &&
          storeIndex.subject.slug !== 'sankt-peterburg') ||
        (storeIndex.city && !!Object.keys(storeIndex.city).length)
          ? storeIndex.path
            ? `/${storeIndex.path}/`
            : ''
          : '',
      visible: true
    },
    {
      title: `${
        (storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : '') +
        ' ' +
        storeIndex.subject?.name_variations?.p_roditelny
      }`,
      path:
        Object.keys(route.query).length && !Object.keys(route.query).includes('page') && storeIndex.path
          ? `/${storeIndex.path}/region/${storeIndex.subject?.slug}/`
          : '',
      visible:
        storeIndex.subject &&
        !!Object.keys(storeIndex.subject).length &&
        storeIndex.subject.slug !== 'moskva' &&
        storeIndex.subject.slug !== 'sankt-peterburg' &&
        storeIndex.subject?.name_variations?.p_roditelny
    },
    {
      title: `${
        (storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : '') +
        ' ' +
        storeIndex.city?.name_variations?.p_roditelny
      }`,
      path:
        Object.keys(route.query).length && !Object.keys(route.query).includes('page') && storeIndex.path
          ? `/${storeIndex.path}/${route.params?.subjectSlug ? 'region' : 'city'}/${
              storeIndex.city && !!Object.keys(storeIndex.city).length ? storeIndex.city?.slug + `/` : ''
            }`
          : '',
      visible: storeIndex.city && !!Object.keys(storeIndex.city).length && storeIndex.city?.name_variations?.p_roditelny
    }
  ].filter((bread) => !!bread.visible)
);

const filterParams = computed(() => ({
  type: currentPath.value === 'vuz' ? 'university' : 'college',
  subject_id: storeIndex.subject.id || undefined,
  city_id: storeIndex.city.id || undefined,
  direction_slug: route.query.group
    ? route.query.group
    : route.query.spec
    ? storeFilter.directionItem?.slug
    : undefined,
  level_slug: currentPath.value === 'vuz' ? route.query.level || 'bac,spec' : undefined,
  base_slug: route.query.base || undefined,
  okso_code: route.query.spec || undefined,
  is_budget: !!route.query.budget || undefined,
  is_state: !!route.query.state || undefined,
  form_slug: route.query.form || undefined,
  has_military: !!route.query.mil || undefined,
  has_hostel: !!route.query.host || undefined,
  at_vuz: !!route.query.atvuz || undefined
}));

const isOkso6 = computed(() => route.query.spec && route.query.spec.length === 8);

const promoParams = computed(() => ({
  'limit': 3,
  'cid': storeIndex.cid,
  'count_views': true,
  'filters[organization_type]': props.type,
  'filters[subject_slug]': route.params.subjectSlug
    ? route.params.subjectSlug
    : storeIndex.city && !!Object.keys(storeIndex.city).length
    ? storeIndex.city?.subject?.slug
    : undefined,
  'filters[okso6_code]': isOkso6.value ? route.query.spec : undefined,
  'modifiers[okso6_code]': isOkso6.value ? route.query.spec : undefined,
  'modifiers[okso3_code]': !isOkso6.value ? route.query.spec : undefined,
  'no_cache': true
}));

const listingParams = computed(() => ({
  with: 'no_organization_specialities',
  type: currentPath.value === 'vuz' ? 'university,faculty' : 'college,faculty',
  perPage: 15,
  page: route.query.page || 1,
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined,
  direction_slug: route.query.group
    ? route.query.group
    : route.query.spec
    ? storeFilter.directionItem?.slug
    : undefined,
  okso_code: route.query.spec || undefined,
  level_slug: currentPath.value === 'vuz' ? route.query.level : currentPath.value === 'ssuz' ? 'npo,spo' : undefined,
  base_slug: route.query.base || undefined,
  form_slug: route.query.form || undefined,
  budget: route.query.budget || undefined,
  state: route.query.state || undefined,
  atvuz: route.query.atvuz || undefined,
  mil: route.query.mil || undefined,
  host: route.query.host || undefined,
  no_cache: process.env.NODE_ENV === 'development' ? 1 : undefined,
  is_visible_in_list: true
}));

const filterDisQuery = useApiFilterDisOrganizations(filterParams);
const mainListingPageQuery = useApiMainListingPage(listingParams);
const promoQuery = useApiPromoCampaigns('above_list', promoParams, true);

// Загружаем данные фильтров, списка и промо-баннеров
await Promise.all([filterDisQuery.suspense(), mainListingPageQuery.suspense(), promoQuery.suspense()]);

const { isFetching: filterPending } = filterDisQuery;
const { isFetching: listingPending } = mainListingPageQuery;
const { isFetching: promoLoading } = promoQuery;

// Используем computed для реактивного получения данных промо-баннеров
const promosData = computed(() => promoQuery.data.value?.promos || []);

// Текущая страница пагинации
const currentPage = computed(() => Number(route.query.page) || 1);

// Синхронизируем listingMeta из storeApi в storeFilter для useListingSeo
watch(
  () => storeApi.listingMeta,
  (newMeta) => {
    storeFilter.listingMeta = newMeta;
  },
  { immediate: true }
);

// methods
const filterReset = () => {
  router.replace({ query: {} });
};

const handleChangePage = () => {
  return useSmoothScroll(600);
};

const filterChange = (query) => {
  router.replace({
    path: storeIndex.path
      ? `/${storeIndex.path}${
          storeIndex.city?.slug || storeIndex.subject?.slug
            ? '/' +
              (route.params?.subjectSlug ? 'region' : 'city') +
              '/' +
              (storeIndex.subject?.slug ? storeIndex.subject?.slug + '/' : storeIndex.city?.slug + '/')
            : '/'
        }`
      : '/',
    query: useSortParams(FILTER_ORDER_ATTRIBUTES, query)
  });
};

</script>

<style lang="scss">
.page-listing {
  @media (min-width: 1024px) {
    padding-inline: 0;
  }

  &__title {
    margin-bottom: to-rem(24);
  }

  &__breadcrumbs {
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      margin-top: to-rem(24);
      margin-bottom: to-rem(24);
    }
  }

  &__found {
    color: var(--base-black);
    font-size: 14px;
    line-height: 157%;
    order: 0;

    @media (min-width: 1024px) {
      order: 1;
    }
  }

  &__chips {
    order: 1;

    @media (min-width: 1024px) {
      order: 0;
    }
  }

  &__message {
    font-weight: 500;
    font-size: to-rem(24);
    line-height: to-rem(32);

    @media (min-width: 768px) {
      font-size: to-rem(32);
      line-height: to-rem(40);
    }
  }

  &__promo {
    margin-bottom: to-rem(24);

    &:last-child {
      margin-bottom: to-rem(40);
    }
  }

  &__mobile-filter {
    @media (min-width: 1024px) {
      display: none;
    }
  }

  &__filter {
    display: none;
    height: max-content;
    margin-bottom: to-rem(30);

    @media (min-width: 1024px) {
      display: block;
    }
  }

  &__content {
    @media (min-width: 1024px) {
      display: grid;
      grid-template-columns: to-rem(260) 1fr;
      gap: to-rem(24);
    }
  }

  &__sort {
    margin-bottom: to-rem(16);
  }

  &__items {
    margin-bottom: to-rem(40);
  }

  &__view-list {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__pagination {
    width: 100%;

    ul {
      justify-content: center;
    }
  }

  &__seo {
    margin-bottom: to-rem(64);
  }

  &__skeleton {
    &-breadcrumb {
      height: to-rem(19);
      margin-block: to-rem(24);
      border-radius: var(--border-radius-x2);
      width: to-rem(300);

      @media (min-width: 768px) {
        margin-bottom: to-rem(24);
      }
    }

    &-found {
      margin-bottom: to-rem(24);
      border-radius: var(--border-radius-x4);
      height: to-rem(24);
      width: to-rem(350);
    }

    &-chips {
      width: to-rem(300);
      height: to-rem(28);
      margin-bottom: to-rem(24);
      border-radius: var(--border-radius-x4);
    }

    &-mobil-filter {
      border-radius: var(--border-radius-x4);
      width: 100%;
      height: to-rem(56);
    }

    &-seo {
      height: to-rem(400);
      width: 100%;
      border-radius: var(--border-radius-x2);
      margin-bottom: to-rem(64);
    }

    &-filter {
      border-radius: var(--border-radius-x4);
      height: to-rem(888);
    }

    &-pagination {
      border-radius: var(--border-radius-x4);
      height: to-rem(40);
      margin-bottom: to-rem(40);
    }

    &-list {
      height: to-rem(1200);
      width: 100%;
      border-radius: var(--border-radius-x2);
      margin-bottom: to-rem(32);
    }

    &-promo {
      height: to-rem(46);
      border-radius: var(--border-radius-x2);
      margin-bottom: to-rem(24);

      &:last-child {
        margin-bottom: to-rem(40);
      }
    }
  }

  &__navigation {
    display: flex;
    flex-direction: column;
    margin-bottom: to-rem(24);

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
      flex-direction: row;
      align-items: flex-start;
    }

    &-left {
      flex: 1;
      order: 1;

      @media (min-width: 1024px) {
        order: 0;
      }
    }

    &-right {
      display: flex;
      justify-content: space-between;
      align-items: center;
      order: 0;
      margin-bottom: to-rem(16);

      @media (min-width: 1024px) {
        order: 1;
        margin-bottom: 0;
      }
    }
  }
}
</style>
