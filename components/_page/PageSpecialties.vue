<template>
  <PPage css-class="page-spec">
    <template #breadcrumbs>
      <ABreadcrumb class="page-spec__breadcrumbs" :items="breadcrumbs" />
    </template>

    <template #heading>
      <ATitle class="page-spec__title" tag="h1">{{ title }}</ATitle>
    </template>

    <div class="page-spec__tabs">
      <ATabs v-model="currentItem" :items="tabsItems" @update:model-value="setPage" />
    </div>

    <div v-if="computedSpecialitiesData?.length" class="page-spec__list">
      <template v-for="(spec, index) in computedSpecialitiesData" :key="spec.code">
        <div class="page-spec__list-item">
          <SpecialtiesCard
            :data="spec"
            :code="spec.code"
            :group-name="spec.group_name"
            :name="spec.name"
            :score-budget="spec.organization_specialities_min_budget_score"
            :score-commercial="spec.organization_specialities_min_commercial_score"
            :cost="spec.organization_specialities_min_cost"
            :program-path="{
              path: `/${type === 'university' ? 'vuz' : 'ssuz'}/${
                storeIndex.city?.slug
                  ? 'city/' + storeIndex.city?.slug + '/'
                  : storeIndex.subject?.slug
                  ? 'region/' + storeIndex.subject?.slug + '/'
                  : ''
              }`,
              query: {
                level: storeIndex.path === 'vuz' ? currentItem || undefined : undefined,
                spec: spec.code
              }
            }"
            :program-count="spec.organization_specialities_count"
            :org-count="spec.organizations_count"
            :faculty-count="spec.faculties_count"
          >
            <template #actions>
              <AButton
                v-if="spec.organization_specialities_count"
                label="Подробнее"
                variant="n-outline"
                block
                class="page-spec__button"
                @click="
                  openMore({
                    path: `/${type === 'university' ? 'vuz' : 'ssuz'}/${
                      storeIndex.city?.slug
                        ? 'city/' + storeIndex.city?.slug + '/'
                        : storeIndex.subject?.slug
                        ? 'region/' + storeIndex.subject?.slug + '/'
                        : ''
                    }`,
                    query: {
                      level: storeIndex.path === 'vuz' ? currentItem || undefined : undefined,
                      spec: spec.code
                    }
                  })
                "
              />
              <AButton
                label="Поступить"
                variant="n-primary"
                block
                class="page-spec__button"
                @click="
                  openModalLead({
                    id: spec.okso6_id || spec.okso3_id,
                    type: spec.okso6_id ? 'Okso6' : spec.okso3_id ? 'Okso3' : undefined,
                    name: `${spec.name} ${spec.code}`
                  })
                "
              />
            </template>
          </SpecialtiesCard>
        </div>

        <div v-if="index === 2" class="page-spec__quiz">
          <QuizInline />
        </div>
      </template>
    </div>

    <div class="page-spec__pagination">
      <APagination
        :page="route.query?.page || 1"
        :total="specialitiesData.meta?.last_page"
        :total-visible="3"
        @change="changePage"
      />
    </div>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';
import ATabs from '~/components/_ui/a-tabs.vue';
import AButton from '~/components/_ui/a-button.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import QuizInline from '~/components/QuizInline.vue';
import { LEVELS, LEVELS_CRUTCH, LEVEL_DEFAULT } from '@/shared/constants';
import { useIndexStore } from '~/store/index';
import { useApiSpecialitiesPage } from '~/composables/api';

const storeIndex = useIndexStore();
const route = useRoute();
const router = useRouter();

const props = defineProps({
  type: {
    type: String,
    default: ''
  }
});

const currentPage = ref(1);
const currentItem = ref(props.type === 'university' ? LEVELS[0].slug : LEVELS_CRUTCH[0].slug);

const currentItemName = computed(() =>
  props.type === 'university'
    ? LEVELS.find((i) => i.slug === currentItem.value).name
    : LEVELS_CRUTCH.find((i) => i.slug === currentItem.value).name
);
const specParams = computed(() => ({
  type: storeIndex.path === 'vuz' ? 'university' : 'college',
  level_slug: currentItem.value || LEVEL_DEFAULT,
  page: currentPage.value,
  perPage: 25,
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined
}));
const specialitiesQuery = useApiSpecialitiesPage(specParams);
await specialitiesQuery.suspense();

const specialitiesData = computed(() => specialitiesQuery.data.value || []);

watch([currentPage, currentItem], async () => {
  await specialitiesQuery.refetch();
});

const computedSpecialitiesData = computed(() =>
  specialitiesData.value && Array.isArray(specialitiesData.value?.data)
    ? specialitiesData.value?.data.filter((i) => i.organization_specialities_count)
    : []
);

if (!specialitiesData.value.data) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Specialities Not Found ---',
    fatal: true
  });
}

const breadcrumbs = computed(() =>
  [
    {
      title: storeIndex.path === 'vuz' ? 'Вузы России' : 'Колледжи России',
      path: storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`,
      visible: true
    },
    {
      title:
        (storeIndex.path === 'vuz' ? 'Вузы ' : 'Колледжи ') +
        (storeIndex.city?.name
          ? storeIndex.city?.name_variations?.p_roditelny
          : storeIndex.subject?.name_variations?.p_roditelny),
      path: `${storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`}${
        storeIndex.city?.slug ? 'city/' + storeIndex.city?.slug + '/' : 'region/' + storeIndex.subject?.slug + '/'
      }`,
      visible: !!storeIndex.city?.name || !!storeIndex.subject?.name
    },
    {
      title: 'Специальности',
      path: ``,
      visible: true
    }
  ].filter((b) => b.visible)
);

const cityOrSubjectTitle = computed(() =>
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

const title = computed(
  () => `Специальности в ${storeIndex.path === 'vuz' ? 'вузах ' : 'колледжах '} ${cityOrSubjectTitle.value}`
);

const tabsItems = ref(props.type === 'university' ? LEVELS : LEVELS_CRUTCH);

const setPage = () => {
  currentPage.value = undefined;
  router.replace({
    query: {
      page: undefined
    }
  });
};

const changePage = (e) => {
  currentPage.value = e;
  useSmoothScroll(700);
};

const openMore = async (path) => {
  await navigateTo(path);
};

const openModalLead = (params) => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'list_spec_button_start');
  storeIndex.landParams = {
    entity_type: 'Profession',
    entity_id: params.id,
    term: `card_${params.name}`,
    land: 'portfolio_demo',
    utm_source: 'portfolio_demo',
    utm_campaign: 'specialization',
    content: params.name,
    ymAction: 'list_spec_button_success'
  };
  storeIndex.isOpenLendModal = true;
};

const metaTitle = computed(
  () => `Специальности ` + (storeIndex.path === 'vuz' ? 'вузов ' : 'колледжей ') + cityOrSubjectTitle.value
);

const metaDescription = computed(
  () =>
    `Специальности, которые есть в ` +
    (storeIndex.path === 'vuz' ? 'вузах ' : 'колледжах ') +
    cityOrSubjectTitle.value +
    `, сгруппированы по коду ОКСО с указанием вузов и количеством образовательных программ`
);

useSeoMeta({
  title: metaTitle,
  description: metaDescription,
});
</script>

<style lang="scss" scoped>
.page-spec {
  &__advert {
    margin: 0 to-rem(-16) to-rem(32);

    @media (min-width: 768px) {
      margin: to-rem(24) 0;
    }

    @media (min-width: 1024px) {
      margin: to-rem(24) 0;
    }
  }

  &__tabs {
    margin-bottom: to-rem(24);
  }

  &__subtitle {
    margin-bottom: to-rem(24);
  }

  &__table {
    margin-bottom: to-rem(32);
    overflow-x: scroll;

    @media (min-width: 768px) {
      overflow-x: initial;
    }
  }

  &__stable {
    min-width: to-rem(456);

    @media (min-width: 768px) {
      min-width: 100%;
    }
  }

  &__pagination {
    text-align: center;
    margin-bottom: to-rem(64);
  }

  &__link {
    color: var(--base-blue);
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

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);

    @media (min-width: 1024px) {
      gap: to-rem(16);
    }
  }

  &__quiz {
    margin-top: to-rem(4);
  }

  &__button {
    flex: 1;

    @media (min-width: 768px) {
      flex: initial;
    }
  }

  &__list {
    margin-bottom: to-rem(24);

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
    }
  }
}
</style>
