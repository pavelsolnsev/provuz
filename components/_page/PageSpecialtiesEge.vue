<template>
  <PPage css-class="page-ege">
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
          {{ useDeclineWord(meta.total, ['специальность', 'специальности', 'специальностей']) }}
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
        <template v-else-if="data.data.length">
          <ul class="page-ege__items">
            <template v-for="(item, index) in data.data" :key="item.id">
              <li>
                <SpecialtiesCard
                  :data="item"
                  :code="item.code"
                  :group-name="item.group_name"
                  :name="item.name"
                  :score-budget="item.organization_specialities_min_budget_score"
                  :score-commercial="item.organization_specialities_min_commercial_score"
                  :cost="item.organization_specialities_min_cost"
                  :program-path="{
                    path: programPath,
                    query: {
                      spec: item.code
                    }
                  }"
                  :program-count="item.organization_specialities_count"
                  :org-count="item.organizations_count"
                  :faculty-count="item.faculties_count"
                >
                  <template #actions>
                    <AButton
                      label="Подробнее"
                      variant="n-outline"
                      class="page-ege__button"
                      @click="
                        openMore({
                          path: programPath,
                          query: {
                            spec: item.code
                          }
                        })
                      "
                    />
                    <AButton
                      label="Поступить"
                      variant="n-primary"
                      class="page-ege__button"
                      @click="
                        openModalLead({
                          id: item.okso6_id || item.okso3_id,
                          type: item.okso6_id ? 'Okso6' : item.okso3_id ? 'Okso3' : undefined,
                          name: `${item.name} ${item.code}`
                        })
                      "
                    />
                  </template>
                </SpecialtiesCard>
              </li>
              <li v-if="index === 2" class="page-ege__quiz">
                <QuizInline />
              </li>
            </template>
          </ul>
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
import AButton from '~/components/_ui/a-button.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import QuizInline from '~/components/QuizInline.vue';
import { DEFAULT_EGE_SLUG } from '~/shared/constants';
import { useApiExams, useApiFilterDisSpecialities, useApiSpecialitiesByExamPage } from '~/composables/api';

const storeIndex = useIndexStore();
const storeApi = useApiStore();
const viewport = useViewport();
const route = useRoute();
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
        (storeIndex.path === 'vuz' ? 'Специальности' : storeIndex.path === 'ssuz' ? 'Специальности' : '') +
        (storeIndex.city && !!Object.keys(storeIndex.city).length && storeIndex.city?.name_variations?.p_roditelny
          ? ' ' + storeIndex.city?.name_variations?.p_roditelny
          : '')
      } по ЕГЭ`,
      path:
        Object.keys(route.query).length && !Object.keys(route.query).includes('page') && storeIndex.path
          ? `/${storeIndex.path}/${storeIndex.city?.slug ? 'city/' + storeIndex.city?.slug + '/' : ''}${
              storeIndex.subject?.slug ? 'region/' + storeIndex.subject?.slug + '/' : ''
            }spec/ege/`
          : '',
      visible: true
    }
  ].filter((el) => el.visible)
);

await useApiExams().suspense();
const exams = computed(() =>
  storeApi.examsData
    ? storeApi.examsData.map((el) => (el.slug === DEFAULT_EGE_SLUG ? { ...el, disabled: true } : el))
    : []
);

const programPath = computed(
  () =>
    `/vuz/${
      storeIndex.city?.slug
        ? 'city/' + storeIndex.city?.slug + '/'
        : storeIndex.subject?.slug
        ? 'region/' + storeIndex.subject?.slug + '/'
        : ''
    }`
);

const examsSlug = computed(
  () => DEFAULT_EGE_SLUG + (convertQueryParams().length ? ',' + convertQueryParams() : '') || DEFAULT_EGE_SLUG
);

const routeKeys = computed(() => Object.keys(route.query));
const findDefaultItem = exams.value.find((el) => el.slug === DEFAULT_EGE_SLUG);
const defaultItem = findDefaultItem ? [{ ...findDefaultItem, disabled: true }] : [];

const chipsData = computed(() => {
  if (!routeKeys.value?.length || (routeKeys.value?.length === 1 && route.query.page)) {
    return defaultItem;
  }

  return exams.value.filter((el) => routeKeys.value.includes(el.slug) || el.slug === DEFAULT_EGE_SLUG);
});

const getExamsId = () =>
  exams.value
    .filter((e) => e && e.slug !== undefined && examsSlug.value.includes(e.slug))
    .map((e) => e.id)
    .join();

const isClearable = computed(() => chipsData.value.length === 1 && chipsData.value[0].slug === DEFAULT_EGE_SLUG);

const filterParams = computed(() => ({
  exam_id: getExamsId(),
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined
}));

const egeParams = ref({
  type: storeIndex.path === 'vuz' ? 'university' : 'college',
  page: route.query.page || 1,
  perPage: 10,
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined,
  exam_slug: DEFAULT_EGE_SLUG + (convertQueryParams().length ? ',' + convertQueryParams() : '') || DEFAULT_EGE_SLUG
});

const egeProgramsQuery = useApiSpecialitiesByExamPage(egeParams);
const filterDisQuery = useApiFilterDisSpecialities(filterParams);
await Promise.all([filterDisQuery.suspense(), egeProgramsQuery.suspense()]);

const { refetch, isFetching: pending } = egeProgramsQuery;

const data = computed(() => storeApi.specialitiesByExamPage || []);
const zeroFilter = computed(() => filterDisQuery.data.value?.exam_id || []);
const meta = computed(() => data.value?.meta);

const changeFilter = async () => {
  egeParams.value.page = 1;

  egeParams.value.exam_slug =
    DEFAULT_EGE_SLUG + (convertQueryParams().length ? ',' + convertQueryParams() : '') || DEFAULT_EGE_SLUG;
  await refetch();
};

function convertQueryParams() {
  const params = { ...route.query };
  delete params.page;
  return Object.keys(params).join();
}

const changePage = async (page) => {
  egeParams.value.page = page;
  await refetch();

  useSmoothScroll(600);
};

const removeChips = async ({ slug }) => {
  await router.replace({ query: { ...route.query, [slug]: undefined } });

  changeFilter();
};

const clearChips = async () => {
  egeParams.page = 1;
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
  () =>
    `Специальности вузов ` +
    cityTitle.value +
    ` по предметам ЕГЭ` +
    (additionalTitle.value ? ': ' + additionalTitle.value : '')
);

const metaTitle = computed(
  () =>
    `Специальности вузов ` + cityTitle.value + ` по ЕГЭ` + (additionalTitle.value ? ': ' + additionalTitle.value : '')
);

const metaDescription = computed(
  () =>
    `Специальности по предметам ЕГЭ` +
    (additionalTitle.value ? ':' + additionalTitle.value + '' : '') +
    ` в вузах ` +
    cityTitle.value +
    ', показаны найденные программы и сгруппированы по специальности (бакалавриат или специалитет)'
);

const openMore = async (path) => {
  await navigateTo(path);
};

const openModalLead = (params) => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'list_spec_ege_button_start');
  storeIndex.landParams = {
    entity_type: 'Profession',
    entity_id: params.id,
    term: `card_${params.name}`,
    land: 'portfolio_demo',
    utm_source: 'portfolio_demo',
    utm_campaign: 'ege',
    content: params.name,
    ymAction: 'list_spec_ege_button_success'
  };
  storeIndex.isOpenLendModal = true;
};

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

  &__quiz {
    list-style: none;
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
      height: to-rem(300);
    }

    &-found {
      border-radius: var(--border-radius-x4);
      height: to-rem(24);
      width: to-rem(350);
    }
  }
}
</style>
