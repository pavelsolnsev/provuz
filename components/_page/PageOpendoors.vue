<template>
  <PPage css-class="page-opendoors">
    <template #breadcrumbs>
      <div class="page-opendoors__header">
        <ABreadcrumb :items="breadcrumbs" />

        <AButton
          label="Сообщить о дне открытых дверей"
          variant="n-outline"
          class="page-opendoors__share"
          @click="showSharePopup = !showSharePopup"
        >
          <template #prepend-icon>
            <IconShareButton class="page-opendoors__share-icon" />
          </template>
        </AButton>

        <ShareModal v-if="showSharePopup" :open="showSharePopup" @close="showSharePopup = false" />
      </div>
    </template>

    <template #heading>
      <ATitle tag="h1">{{ title }}</ATitle>
    </template>

    <div class="page-opendoors__tabs">
      <ATabs v-model="currentItem" :items="navItems" />
    </div>

    <OpendoorsList
      v-if="storeApi.eventsData.data.length"
      :items="storeApi.eventsData.data"
      class="page-opendoors__list"
    />
    <div v-else class="page-opendoors__message">Ничего не найдено</div>

    <div class="page-opendoors__pagination">
      <APagination
        :page="currentPage"
        :total="storeApi.eventsData.meta?.last_page"
        :total-visible="3"
        @change="setPage"
      />
    </div>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';
import ATabs from '~/components/_ui/a-tabs.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import { useIndexStore } from '~/store/index';
import { useApiEventsPage } from '~/composables/api';
import AButton from '~/components/_ui/a-button.vue';
import IconShareButton from '~/components/_icons/IconShareButton.vue';
import ShareModal from '~/components/Opendoors/ShareModal.vue';

const route = useRoute();
const router = useRouter();
const storeApi = useApiStore();
const storeIndex = useIndexStore();

const currentPage = ref(1);
const currentItem = ref(undefined);

const showSharePopup = ref(false);

watch(
  () => currentItem.value,
  (newValue) => {
    if (newValue) currentPage.value = 1;

    router.replace({
      query: {
        page: undefined
      }
    });
  }
);

const eventsParams = computed(() => ({
  is_published: true,
  page: currentPage.value || undefined,
  organization_type: storeIndex.path === 'vuz' ? 'university' : storeIndex.path === 'ssuz' ? 'college' : undefined,
  perPage: 5,
  city_slug: route.params.citySlug || undefined,
  subject_slug: route.params.subjectSlug || undefined,
  with: 'logotype',
  month: currentItem.value === 'all' ? undefined : currentItem.value
}));

await useApiEventsPage(eventsParams).suspense();

if (!storeApi.eventsData.data) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Events Not Found ---',
    fatal: true
  });
}

const navItems = ref([
  {
    name: 'Все',
    slug: 'all'
  },
  ...storeApi.eventsData.meta.months_with_events.map((item) => ({
    name: item.name,
    slug: item.number
  }))
]);

currentItem.value = navItems.value[0]?.slug;

const setPage = (e) => {
  currentPage.value = e;
  useSmoothScroll(600);
};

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
  () => `Дни открытых дверей в ${storeIndex.path === 'vuz' ? 'вузах' : 'колледжах'} ${cityOrSubjectTitle.value}`
);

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
      title: `Дни открытых дверей`,
      path: ``,
      visible: true
    }
  ].filter((b) => !!b.visible)
);

const metaTitle = computed(
  () =>
    `Дни открытых дверей ` +
    (storeIndex.path === 'vuz' ? 'вузов ' : 'колледжей ') +
    cityOrSubjectTitle.value +
    ' ' +
    useCurrentYear() +
    ` – ближайшие ДОД`
);

const metaDescription = computed(
  () =>
    `Ближайшие дни открытых дверей в ` +
    (storeIndex.path === 'vuz' ? 'вузах ' : 'колледжах ') +
    cityOrSubjectTitle.value +
    ' ' +
    useCurrentYear() +
    ` года, ссылки на официальные страницы мероприятий`
);

useSeoMeta({
  title: metaTitle,
  description: metaDescription,
});
</script>

<style lang="scss" scoped>
.page-opendoors {
  &__tabs {
    margin-bottom: to-rem(24);
  }

  &__header {
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    gap: to-rem(24);

    @media (min-width: 768px) {
      flex-direction: row;
    }
  }

  &__list {
    margin-bottom: to-rem(40);
  }

  &__pagination {
    text-align: center;
    margin-bottom: to-rem(40);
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

  &__share {
    border: to-rem(1) solid var(--base-blue) !important;

    &:deep(.a-button__label) {
      color: var(--base-blue);
      font-weight: 600;
    }

    &-icon {
      margin-right: to-rem(10);
    }
  }
}
</style>
