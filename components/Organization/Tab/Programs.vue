<template>
  <section v-if="injectData" ref="section" class="org-tab-programs">
    <ATitle tag="h2" class="org-tab-programs__title" size="2xl">{{ title }}</ATitle>

    <section class="org-tab-programs__navigation">
      <div class="org-tab-programs__navigation-left">
        <MSkeleton
          v-if="filterPending && !isShowFilter"
          :is-show="false"
          block-class="org-tab-programs__skeleton-chips"
        />

        <ListingChips v-else :type="type" />
      </div>
      <div class="org-tab-programs__navigation-right">
        <MSkeleton v-if="programsPending" :is-show="false" block-class="org-tab-programs__skeleton-found" />

        <p v-else-if="storeApi.organizationProgramsData.meta" class="org-tab-programs__totals">
          {{ storeApi.organizationProgramsData.meta.total }} программ
        </p>

        <MSkeleton v-if="filterPending" :is-show="false" block-class="org-tab-programs__skeleton-mobil-filter" />
        <ListingMobilFilter
          v-else
          class="org-tab-programs__mobile-filter"
          :hide-fields="hideFilterFields"
          :type="type"
          :zero-filters="zeroFilters"
          is-hide-zero
          @clear="filterReset"
          @change="filterChange"
        />
      </div>
    </section>

    <div class="org-tab-programs__content-wrapper">
      <template v-if="viewport.isGreaterThan('tablet')">
        <MSkeleton
          v-if="filterPending && !isShowFilter"
          :is-show="false"
          block-class="org-tab-programs__skeleton-filter"
        />
        <ListingFilter
          v-else
          class="org-tab-programs__filter"
          :type="type"
          :hide-fields="hideFilterFields"
          :zero-filters="zeroFilters"
          is-hide-zero
          @change="filterChange"
        />
      </template>

      <div class="org-tab-programs__items-wrapper">
        <MSkeleton v-if="programsPending" :is-show="false" block-class="org-tab-programs__skeleton-list" />
        <ul
          v-else-if="!programsPending && storeApi.organizationProgramsData.data.length"
          class="org-tab-programs__items"
        >
          <li v-for="item of storeApi.organizationProgramsData.data" :key="item" class="org-tab-programs__item">
            <OrganizationTabProgram
              :breadcrumbs="getBreadcrumbs(item)"
              :name="item.profile || item.speciality?.name || ''"
              :info-list="getInfoItems(item)"
              :block-items="getBlockItems(item)"
              :button="{
                label: 'Поступить',
                variant: 'secondary'
              }"
              :data="item"
              is-custom-button
              @click-action="handleEnroll(item)"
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
        <p v-else class="org-tab-programs__message">Ничего не найдено</p>

        <APagination
          v-if="storeApi.organizationProgramsData.meta"
          :total-visible="3"
          class="org-tab-programs__pagination"
          :total="storeApi.organizationProgramsData.meta.last_page"
          :page="route.query?.page || 1"
          sorted
          @change="changePage"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import MSkeleton from '~/components/_ui/m-skeleton.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import { FORMS } from '~/shared/constants';
import { useApiStore } from '~/store/api';
import { useFilterStore } from '~/store/filter';
import { useApiFilterDisOrganizationsSpecialities, useApiOrganizationPrograms } from '@/composables/api/';
import { FILTER_ORDER_ATTRIBUTES } from '@/shared/constants';

const storeFilter = useFilterStore();
const storeIndex = useIndexStore();
const storeApi = useApiStore();
const viewport = useViewport();
const router = useRouter();
const route = useRoute();
const section = ref(null);

const props = defineProps({
  type: {
    type: String,
    default: 'university'
  },
  isFaculty: {
    type: Boolean,
    default: false
  }
});

const injectData = !props.isFaculty ? storeApi.organizationData : inject('facultyData');

if (!injectData) {
  throw createError({
    statusCode: 404,
    statusMessage: `${!props.isFaculty ? 'Организации' : 'Факультета'} не существует`,
    fatal: true
  });
}

const hideFilterFields = ['additionally'];
const isShowFilter = ref(false);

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

const programParams = computed(() => ({
  page: route.query?.page || 1,
  organization_id: injectData?.id || undefined,
  //type: props.type,
  perPage: 10,

  level_slug:
    storeIndex.path === 'vuz'
      ? route.query.level
        ? route.query.level
        : 'bac,spec'
      : storeIndex.path === 'ssuz'
      ? 'npo,spo'
      : undefined,

  base_slug: route.query.base || undefined,
  direction_slug: route.query.group
    ? route.query.group
    : route.query.spec
    ? storeFilter.directionItem?.slug
    : undefined,
  okso_code: route.query?.spec || undefined,
  budget: route.query?.budget || undefined,
  form_slug: route.query?.form || undefined,
  state: route.query?.state || undefined,
  with: 'exams'
}));

const filterParams = computed(() => ({
  type: storeIndex.path === 'vuz' ? 'university' : 'college',
  // subject_id: injectData.subject_id || undefined,
  // city_id: injectData.city_id || undefined,
  direction_slug: route.query.group
    ? route.query.group
    : route.query.spec
    ? storeFilter.directionItem?.slug
    : undefined,
  level_slug: storeIndex.path === 'vuz' ? route.query.level || 'bac,spec' : undefined,
  organization_id: injectData.id,
  okso_code: route.query.spec || undefined,
  base_slug: route.query.base || undefined,
  is_budget: !!route.query.budget || undefined,
  is_state: !!route.query.state || undefined,
  form_slug: route.query.form || undefined,
  has_military: !!route.query.mil || undefined,
  has_hostel: !!route.query.host || undefined,
  at_vuz: !!route.query.atvuz || undefined
}));

const orgProgramsQuery = useApiOrganizationPrograms(programParams);
const filterDisQuery = useApiFilterDisOrganizationsSpecialities(filterParams);
await Promise.all([orgProgramsQuery.suspense(), filterDisQuery.suspense()]);

const { isFetching: filterPending } = filterDisQuery;
const { isFetching: programsPending } = orgProgramsQuery;

const filterChange = (query) => {
  isShowFilter.value = false;

  router.replace({ path: route.path, query: { ...useSortParams(FILTER_ORDER_ATTRIBUTES, query), page: undefined } });
};

const filterReset = () => {
  router.replace({ query: {} });
};

const changePage = () => {
  isShowFilter.value = true;

  nextTick(() => {
    section.value.scrollIntoView({ behavior: 'smooth' });
  });
};

const handleEnroll = (item) => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'card_program_button_start');

  const hasLeadEmailTo = props.isFaculty
    ? storeApi.facultyData?.has_lead_email_to
    : storeApi.organizationData?.has_lead_email_to;

  const entityId = hasLeadEmailTo
    ? props.isFaculty
      ? storeApi.facultyData?.parent_id
      : storeApi.organizationData?.id
    : item.id;

  const programName = item.profile || item.speciality?.name || item.name || '';

  storeIndex.landParams = {
    entity_type: hasLeadEmailTo ? 'Organization' : 'OrganizationSpeciality',
    entity_id: entityId,
    term: `card`,
    content: `Программа: ${programName}`,
    ymAction: 'card_program_button_success'
  };
  storeIndex.isOpenLendModal = true;
};

const getBreadcrumbs = ({ okso3, okso6, form, faculty }) => {
  const okso = okso3 || okso6;
  let result = [];

  if (okso) {
    result = [{ name: okso?.code, active: true }, { name: okso?.name }];
  }

  if (form) {
    result.push({ name: form.name });
  }
  if (faculty) {
    result.push({ name: faculty.name, large: true });
  }

  return result;
};

const getInfoItems = ({ budget_place_count, budget_score, commercial_places_count, commercial_score }) => {
  const result = [];
  let budgetChips;
  let commercialChips;

  if (budget_place_count) {
    budgetChips =
      injectData.type === 'college'
        ? [`${budget_place_count} мест`]
        : [`${budget_place_count} мест`, `${budget_score} — мин. проходной балл`];
  } else budgetChips = ['-'];

  if (commercial_places_count) {
    commercialChips =
      injectData.type === 'college'
        ? [`${commercial_places_count} мест`]
        : [`${commercial_places_count} мест`, `${commercial_score} — мин. проходной балл`];
  } else commercialChips = ['-'];

  result.push({
    label: 'Бюджет',
    chips: budgetChips
  });

  result.push({
    label: 'Платно',
    large: true,
    chips: commercialChips
  });

  return result;
};

const getBlockItems = ({ cost, duration }) => {
  return [
    { label: 'Стоимость обучения', count: `${useCost(cost)} в год` },
    { label: 'Время обучения', count: useDuration(duration) }
  ];
};

const directionTitle = computed(() =>
  storeFilter.directions && !!storeFilter.directions.length && route.query.group
    ? route.query.state
      ? storeFilter.getDirectionBySlug(route.query.group).name.toLowerCase() + ' '
      : storeFilter.getDirectionBySlug(route.query.group).name + ' '
    : ''
);

const levelsMap = new Map([
  ['mag', 'магистратуры'],
  ['phd', 'аспирантуры'],
  ['9', 'после 9 класса'],
  ['11', 'после 11 класса']
]);

const baseTitle = computed(() =>
  storeFilter.currentQuery.base ? ' ' + levelsMap.get(storeFilter.currentQuery.base) + ' ' : ''
);

const levelTitle = computed(() =>
  storeFilter.currentQuery.level
    ? ' ' + levelsMap.get(storeFilter.currentQuery.level) + ' '
    : storeFilter.currentQuery.spec
    ? ' со специальностью'
    : ''
);
const specTitle = computed(() =>
  storeFilter.currentQuery.spec && storeFilter.specialitiesItem ? ` «${storeFilter.specialitiesItem?.name}» ` : ''
);

const additionalTitle = computed(() => {
  return useMetaTitle(storeFilter.metaTitles);
});

const formTitle = computed(() => {
  const result = FORMS.find((f) => f.slug === storeFilter.currentQuery.form)?.name.toLowerCase();

  return result ? ' ' + result : '';
});

const title = computed(
  () =>
    directionTitle.value +
    (directionTitle.value ? ` программы ` : 'Программы ') +
    baseTitle.value +
    levelTitle.value +
    specTitle.value +
    injectData.short_name +
    (additionalTitle.value ? ` с ` + additionalTitle.value : '') +
    formTitle.value
);

</script>

<style lang="scss">
.org-tab-programs {
  margin-bottom: to-rem(64);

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

  &__title {
    margin-bottom: to-rem(24);
  }

  &__totals {
    font-weight: 400;
    color: var(--text-primary);
    line-height: to-rem(22);
    font-size: to-rem(14);

    @media (min-width: 1024px) {
      line-height: to-rem(22);
      font-size: to-rem(14);
    }
  }

  &__filter {
    height: max-content;
  }

  &__content-wrapper {
    @media (min-width: 1024px) {
      display: grid;
      grid-template-columns: to-rem(260) 1fr;
      gap: to-rem(24);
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

  &__mobile-filter {
    @media (min-width: 1024px) {
      display: none;
    }
  }

  &__mobil-filter {
    margin-bottom: to-rem(24);
  }

  &__sort {
    margin-bottom: to-rem(16);
  }

  &__items-wrapper {
    width: 100%;
  }

  &__items {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);
    margin-bottom: to-rem(32);

    @media (min-width: 1024px) {
      gap: to-rem(16);
    }
  }

  &__item {
    width: 100%;
  }

  &__link {
    color: var(--base-blue);
  }

  &__pagination {
    width: 100%;

    ul {
      justify-content: center;
    }
  }

  &__skeleton {
    &-filter {
      border-radius: var(--border-radius-x4);
      height: to-rem(888);
    }

    &-list {
      height: to-rem(1200);
      width: 100%;
      border-radius: var(--border-radius-x4);
      margin-bottom: to-rem(32);
    }

    &-found {
      margin-bottom: to-rem(24);
      border-radius: var(--border-radius-x4);
      height: to-rem(22);
      width: to-rem(350);

      @media (min-width: 768px) {
        height: to-rem(24);
      }
    }

    &-chips {
      height: to-rem(32);
      margin-bottom: to-rem(24);
      border-radius: var(--border-radius-x4);
    }

    &-mobil-filter {
      height: to-rem(56);
      border-radius: var(--border-radius-x4);
      margin-bottom: to-rem(24);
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
