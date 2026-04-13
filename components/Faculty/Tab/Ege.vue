<template>
  <section ref="section" class="org-tab-ege">
    <ATitle tag="h2" class="org-tab-ege__title" size="2xl">{{ title }}</ATitle>

    <div class="org-tab-ege__navigation">
      <div class="org-tab-ege__navigation-left">
        <AChips :data="chipsData" :is-hide-clear="isClearable" @click-item="removeChips" @clear="clearChips" />
      </div>
      <div class="org-tab-ege__navigation-right">
        <MSkeleton v-if="isPending" :is-show="false" block-class="org-tab-ege__skeleton-found" />
        <p v-else-if="meta?.total" class="org-tab-ege__found">
          {{ useDeclineWord(meta.total, ['программа', 'программы', 'программ']) }}
        </p>

        <CityEgeMobileFilter
          class="org-tab-ege__mobile-filter"
          :chips-data="chipsData"
          :data="exams"
          :zero-filter="zeroFilter"
          @remove-chips-item="removeChips"
          @clear-chips="clearChips"
          @change-filter="changeFilter"
        />
      </div>
    </div>

    <div class="org-tab-ege__container">
      <div v-if="viewport.isGreaterThan('tablet')" class="org-tab-ege__filter">
        <CityEgeFilter :data="exams" :zero-filter="zeroFilter" @change="changeFilter" />
      </div>

      <div class="org-tab-ege__content">
        <div v-if="isPending" class="org-tab-ege__skeleton-cards">
          <MSkeleton
            v-for="item in useCreateRange(10)"
            :key="item"
            :is-show="false"
            block-class="org-tab-ege__skeleton-card"
          />
        </div>
        <template v-else-if="data?.length">
          <ul class="org-tab-ege__items">
            <li v-for="item in data" :key="item.id">
              <OrganizationTabProgram
                :breadcrumbs="getBreadcrumbs(item)"
                :name="item.profile"
                :info-list="getInfoItems(item)"
                :block-items="getBlockItems(item)"
                :button="{
                  label: 'Поступить',
                  variant: 'secondary'
                }"
                :data="item"
                is-custom-button
                @click-action="openModalLead(item)"
              >
                <template #subscription>
                  <OrganizationEgeExams v-if="storeIndex.path !== 'ssuz'" :exams="item.exams" />
                  <template v-if="item.base_id">
                    База поступления:
                    <span class="font-s org-tab-programs__link first"
                      >после {{ item.base_id === 1 ? '9' : '11' }} класса</span
                    >
                  </template>
                </template>
              </OrganizationTabProgram>
            </li>
          </ul>
          <div class="org-tab-ege__pagination">
            <APagination :page="egeParams.page" :total="meta?.last_page" :total-visible="3" @change="changePage" />
          </div>
        </template>
        <template v-else>
          <p class="org-tab-ege__message">Ничего не найдено</p>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup>
import APagination from '~/components/_ui/a-pagination.vue';
import AChips from '~/components/_ui/a-chips.vue';
import ATitle from '~/components/_ui/a-title.vue';
import MSkeleton from '~/components/_ui/m-skeleton.vue';
import { DEFAULT_EGE_SLUG } from '~/shared/constants';
import { useApiExams, useApiFilterDisOrganizationsSpecialities, useApiProgramsExams } from '~/composables/api';

const storeIndex = useIndexStore();
const viewport = useViewport();
const route = useRoute();
const router = useRouter();
const storeApi = useApiStore();

const section = ref(null);

await useApiExams().suspense();

const zeroFilter = computed(() => filterSpecDisQuery.data.value?.exam_id || []);

const exams = computed(() =>
  storeApi.examsData
    ? storeApi.examsData.map((el) => (el.slug === DEFAULT_EGE_SLUG ? { ...el, disabled: true } : el))
    : []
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

const isClearable = computed(() => chipsData.value.length === 1 && chipsData.value[0].slug === DEFAULT_EGE_SLUG);

const examsSlug = computed(
  () => DEFAULT_EGE_SLUG + (convertQueryParams().length ? ',' + convertQueryParams() : '') || DEFAULT_EGE_SLUG
);

const getExamsId = () =>
  exams.value
    .filter((e) => e && e.slug !== undefined && examsSlug.value.includes(e.slug))
    .map((e) => e.id)
    .join();

const filterParams = computed(() => ({
  faculty_id: storeApi.facultyData.id,
  exam_id: getExamsId()
}));

const egeParams = ref({
  page: route.query.page || 1,
  perPage: 10,
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined,
  faculty_id: storeApi.facultyData.id,
  organization_id: storeApi.organizationData.id,
  exam_id: getExamsId()
});

const egeProgramsQuery = useApiProgramsExams(egeParams);
const filterSpecDisQuery = useApiFilterDisOrganizationsSpecialities(filterParams);
await Promise.all([filterSpecDisQuery.suspense(), egeProgramsQuery.suspense()]);

const { refetch, isFetching: isPending } = egeProgramsQuery;

const data = computed(() => storeApi.programsExamsData?.data);
const meta = computed(() => storeApi.programsExamsData?.meta);

const changeFilter = async () => {
  egeParams.value.page = 1;
  egeParams.value.exam_id = getExamsId();

  await refetch();
};

function convertQueryParams() {
  const params = { ...route.query };
  delete params.page;
  return Object.keys(params).join();
}

const changePage = (page) => {
  egeParams.value.page = page;
  refetch();

  nextTick(() => {
    section.value.scrollIntoView({ behavior: 'smooth' });
  });
};

const getInfoItems = (item) => {
  const budget = item.organization_specialities_total_budget_places
    ? [
        useDeclineWord(item.organization_specialities_total_budget_places, ['место', 'места', 'мест']),
        `${item.organization_specialities_min_budget_score} — мин. проходной балл`
      ]
    : ['-'];
  const commercial = item.organization_specialities_total_commercial_places
    ? [
        useDeclineWord(item.organization_specialities_total_commercial_places, ['место', 'места', 'мест']),
        `${item.organization_specialities_min_commercial_score} — мин. проходной балл`
      ]
    : ['-'];

  return [
    { label: 'Бюджет', chips: budget },
    { label: 'Платно', chips: commercial, large: true }
  ];
};

const getBlockItems = (item) => {
  return [
    { label: 'Количество вузов', count: item?.organizations_count || '-' },
    { label: 'Количество факультетов', count: item?.faculties_count || '-' },
    {
      label: 'Стоимость обучения',
      count: item?.organization_specialities_min_cost
        ? useCost(item?.organization_specialities_min_cost) + ' в год'
        : '-'
    }
  ];
};

const removeChips = async ({ slug }) => {
  await router.replace({ query: { ...route.query, [slug]: undefined } });

  changeFilter();
};

const clearChips = async () => {
  egeParams.value.page = 1;
  await router.replace({ query: {} });

  changeFilter();
};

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

  storeIndex.additionalEgeTitle = result || ``;

  return result || ``;
});

const title = computed(
  () =>
    `Программы ${storeApi.facultyData.short_name}
     ${storeApi.organizationData.short_name} по ЕГЭ` + (additionalTitle.value ? ': ' + additionalTitle.value : '')
);

onUnmounted(() => {
  storeIndex.additionalEgeTitle = null;
});

const getBreadcrumbs = ({ speciality, faculty }) => {
  let result = [];

  if (speciality) {
    result = [{ name: speciality?.code, active: true }, { name: speciality?.name }];
  }

  if (faculty) {
    result.push({ name: faculty.name, large: true });
  }

  return result;
};

const openModalLead = (params) => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'faculty_ege_button_start');
  const programName = params.profile || params.speciality?.name || params.name || '';

  storeIndex.landParams = {
    entity_type: storeApi.facultyData?.has_lead_email_to ? 'Organization' : 'Okso6',
    entity_id: storeApi.facultyData?.has_lead_email_to ? storeApi.facultyData?.parent_id : params.id,
    term: `card`,
    content: `Программа: ${programName}`,
    ymAction: 'faculty_ege_button_success'
  };
  storeIndex.isOpenLendModal = true;
};

</script>

<style lang="scss">
.org-tab-ege {
  &__mobile-filter {
    @media (min-width: 1024px) {
      display: none;
    }
  }

  &__title {
    margin-bottom: to-rem(24);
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

  &__link-black {
    color: var(--base-black);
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
