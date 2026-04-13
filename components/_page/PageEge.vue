<template>
  <PPage ref="section" css-class="page-ege">
    <template #breadcrumbs>
      <ABreadcrumb :items="breadcrumbs" />
    </template>

    <template #heading>
      <ATitle tag="h1">{{ title }}</ATitle>
    </template>

    <section class="page-ege__navigation">
      <div class="page-ege__navigation-left">
        <AChips :data="chipsData" :is-hide-clear="isClearable" @click-item="removeChips" @clear="clearChips" />
      </div>
      <div class="page-ege__navigation-right">
        <MSkeleton v-if="pending" :is-show="false" block-class="page-ege__skeleton-found" />

        <p v-else-if="meta.total" class="page-ege__found">
          {{ useDeclineWord(meta.total, ['вуз', 'вуза', 'вузов']) }} /
          {{ useDeclineWord(meta.total_programs, ['программа', 'программы', 'программ']) }}
        </p>

        <CityEgeMobileFilter
          class="page-ege__mobile-filter"
          :chips-data="chipsData"
          :data="exams"
          :zero-filter="zeroFilter"
          @remove-chips-item="removeChips"
          @clear-chips="clearChips"
          @change-filter="changeFilter"
        />
      </div>
    </section>

    <div class="page-ege__container">
      <div v-if="viewport.isGreaterThan('tablet')" class="page-ege__filter">
        <CityEgeFilter :data="exams" :zero-filter="zeroFilter" @change="changeFilter" />
      </div>

      <div class="page-ege__content">
        <div v-if="pending" class="page-ege__skeleton-cards">
          <MSkeleton
            v-for="item in useCreateRange(10)"
            :key="item"
            :is-show="false"
            block-class="page-ege__skeleton-card"
          />
        </div>
        <template v-else-if="data.data?.length">
          <ListingList
            :items="data.data"
            :promos="promosData"
            :pending="pending"
            :pending-promo="promoLoading"
            is-card-ege
          />

          <div class="page-ege__pagination">
            <APagination
              :page="route.query.page || 1"
              :total="meta.last_page"
              :total-visible="3"
              @change="changePage"
            />
          </div>
        </template>
        <template v-else>
          <p class="page-ege__message">Ничего не найдено</p>
        </template>
      </div>
    </div>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';
import AChips from '~/components/_ui/a-chips.vue';
import MSkeleton from '~/components/_ui/m-skeleton.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import { DEFAULT_EGE_SLUG } from '~/shared/constants';
import {
  useApiExams,
  useApiFilterDisSpecialities,
  useApiOrganizationsByExams,
  useApiPromoCampaigns
} from '~/composables/api';

const storeIndex = useIndexStore();
const viewport = useViewport();
const route = useRoute();
const storeApi = useApiStore();
const router = useRouter();

const breadcrumbs = computed(() =>
  [
    {
      title: `${storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : ''} России`,
      path: storeIndex.path ? `/${storeIndex.path}/` : '',
      visible: true
    },
    {
      title: `${
        (storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : '') +
        ' ' +
        storeIndex.subject?.name_variations?.p_roditelny
      }`,
      path: storeIndex.path ? `/${storeIndex.path}/region/${storeIndex.subject?.slug}/` : '',
      visible:
        !(storeIndex.city && !!Object.keys(storeIndex.city).length) &&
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
      path: storeIndex.path ? `/${storeIndex.path}/city/${storeIndex.city?.slug}/` : '',
      visible: storeIndex.city && !!Object.keys(storeIndex.city).length && storeIndex.city?.name_variations?.p_roditelny
    },
    {
      title: `${
        (storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : '') +
        ' ' +
        (storeIndex.city && !!Object.keys(storeIndex.city).length && storeIndex.city?.name_variations?.p_roditelny
          ? storeIndex.city?.name_variations?.p_roditelny
          : '')
      } по ЕГЭ`,
      path:
        Object.keys(route.query).length && !Object.keys(route.query).includes('page') && storeIndex.path
          ? `/${storeIndex.path}/${storeIndex.city?.slug ? 'city/' + storeIndex.city?.slug + '/' : ''}${
              storeIndex.subject?.slug ? 'region/' + storeIndex.subject?.slug + '/' : ''
            }ege/`
          : '',
      visible: true
    }
  ].filter((el) => el.visible)
);

const total = ref(null);
const section = ref(null);

await useApiExams().suspense();
const exams = computed(() =>
  storeApi.examsData
    ? storeApi.examsData.map((el) => (el.slug === DEFAULT_EGE_SLUG ? { ...el, disabled: true } : el))
    : []
);

const examsSlug = computed(
  () => DEFAULT_EGE_SLUG + (convertQueryParams().length ? ',' + convertQueryParams() : '') || DEFAULT_EGE_SLUG
);

const getExamsId = () =>
  exams.value
    .filter((e) => e && e.slug !== undefined && examsSlug.value.includes(e.slug))
    .map((e) => e.id)
    .join();

const routeKeys = computed(() => Object.keys(route.query));
const findDefaultItem = exams.value.find((el) => el.slug === DEFAULT_EGE_SLUG);
const defaultItem = findDefaultItem ? [{ ...findDefaultItem, disabled: true }] : [];

const chipsData = computed(() => {
  if (!routeKeys.value?.length || (routeKeys.value?.length === 1 && route.query.page)) {
    return defaultItem;
  }

  return exams.value.filter((el) => routeKeys.value.includes(el.slug) || el.slug === DEFAULT_EGE_SLUG);
});

const isClearable = computed(() => chipsData.value.length === 1 && chipsData.value[0].slug === DEFAULT_EGE_SLUG);

const filterParams = computed(() => ({
  exam_id: getExamsId(),
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined
}));

const orgParams = ref({
  type: storeIndex.path === 'vuz' ? 'university' : 'college',
  page: route.query.page || 1,
  perPage: 10,
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined,
  exam_slug: DEFAULT_EGE_SLUG + (convertQueryParams().length ? ',' + convertQueryParams() : '') || DEFAULT_EGE_SLUG
});

const egeProgramsQuery = useApiOrganizationsByExams(orgParams);
const filterDisQuery = useApiFilterDisSpecialities(filterParams);
const promoParams = computed(() => ({
  'limit': 3,
  'cid': storeIndex.cid,
  'count_views': true,
  'filters[organization_type]': storeIndex.path === 'vuz' ? 'university' : 'college',
  'filters[subject_slug]': route.params.subjectSlug
    ? route.params.subjectSlug
    : storeIndex.city && !!Object.keys(storeIndex.city).length
    ? storeIndex.city?.subject?.slug
    : undefined,
  'no_cache': true
}));
const promoQuery = useApiPromoCampaigns('above_list', promoParams, true);

await Promise.all([filterDisQuery.suspense(), egeProgramsQuery.suspense(), promoQuery.suspense()]);

const { refetch, isFetching: pending } = egeProgramsQuery;

const data = computed(() => storeApi.organizationsByExamPage || []);
const zeroFilter = computed(() => filterDisQuery.data.value?.exam_id || []);
const meta = computed(() => data.value?.meta);

const promosData = computed(() => promoQuery.data.value?.promos || []);
const { refetch: refetchPromo, isFetching: promoLoading } = promoQuery;

const changeFilter = async () => {
  orgParams.value.page = 1;

  orgParams.value.exam_slug =
    DEFAULT_EGE_SLUG + (convertQueryParams().length ? ',' + convertQueryParams() : '') || DEFAULT_EGE_SLUG;
  await Promise.all([refetch(), refetchPromo()]);
  total.value = data.value.meta.total;
};

function convertQueryParams() {
  const params = { ...route.query };
  delete params.page;
  return Object.keys(params).join();
}

const changePage = (page) => {
  orgParams.value.page = page;
  refetch();

  useSmoothScroll(600);
};

const removeChips = async ({ slug }) => {
  await router.replace({ query: { ...route.query, [slug]: undefined } });

  changeFilter();
};

const clearChips = async () => {
  orgParams.value.page = 1;
  await router.replace({ query: {} });

  changeFilter();
};

const cityTitle = computed(() =>
  (storeIndex.city && !!Object.keys(storeIndex.city).length) ||
  (storeIndex.subject &&
    !!Object.keys(storeIndex.subject).length &&
    storeIndex.subject.slug !== 'moskva' &&
    storeIndex.subject.slug !== 'sankt-peterburg')
    ? storeIndex.city && !!Object.keys(storeIndex.city).length
      ? storeIndex.city?.name_variations?.p_roditelny
      : storeIndex.subject?.name_variations?.p_roditelny
    : 'России'
);

const additionalTitle = computed(() => {
  const selectedExams = exams.value.filter((ex) =>
    Object.keys(route.query).length > 0
      ? Object.keys(route.query).includes(ex.slug) || ex.slug === DEFAULT_EGE_SLUG
      : Object.keys(route.query).includes(ex.slug)
  );

  let result = '';

  selectedExams.forEach((item, index, array) => {
    if (index < array.length - 1) {
      result += `${item.name.toLowerCase()}, `;
    } else {
      result += item.name.toLowerCase();
    }
  });

  return result || ``;
});

const title = computed(
  () => `Вузы ` + cityTitle.value + ` по предметам ЕГЭ` + (additionalTitle.value ? ': ' + additionalTitle.value : '')
);

const metaTitle = computed(
  () => `Вузы ` + cityTitle.value + ` по ЕГЭ` + (additionalTitle.value ? ': ' + additionalTitle.value : '')
);

const metaDescription = computed(
  () =>
    `Подобрать вузы ` +
    cityTitle.value +
    ` по предметам ЕГЭ` +
    (additionalTitle.value ? ': ' + additionalTitle.value + ', ' : ', ') +
    `результаты выбора содержат найденные программы и сгруппированы по вузу, в который можно поступить`
);

useSeoMeta({
  title: metaTitle,
  description: metaDescription,
});
</script>

<style lang="scss">
.page-ege {
  &__mobile-filter {
    @media (min-width: 1024px) {
      display: none;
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

  &__button {
    flex: 1;

    @media (min-width: 768px) {
      flex: initial;
    }
  }

  &__found {
    color: var(--base-black);
    font-size: 14px;
    line-height: 157%;
    order: 0;
  }

  &__container {
    display: flex;
    flex-direction: row;

    @media (min-width: 1024px) {
      gap: to-rem(24);
    }
  }

  &__filter {
    width: to-rem(260);
    grid-area: filter;
  }

  &__items {
    grid-area: items;
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
    width: 100%;
  }

  &__pagination {
    grid-area: pagination;
    margin-inline: auto;
    margin-top: to-rem(32);
    margin-bottom: to-rem(40);
    text-align: center;

    @media (min-width: 1024px) {
      display: flex;
      justify-content: center;
      margin-top: to-rem(24);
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

  &__content {
    flex: 1;
  }

  &__skeleton {
    &-cards {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: to-rem(16);
    }

    &-card {
      border-radius: var(--border-radius-x4);
      height: to-rem(169);
    }

    &-found {
      border-radius: var(--border-radius-x4);
      height: to-rem(24);
      width: to-rem(350);
    }
  }
}
</style>
