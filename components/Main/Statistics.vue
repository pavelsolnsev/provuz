<template>
  <section class="main-statistics">
    <header class="main-statistics__header">
      <div class="main-statistics__tabs">
        <AButton
          v-for="option in orgTypeOptions"
          :key="option.slug"
          :class="['main-statistics__tab', { active: sectionData.organizationType.slug === option.slug }]"
          @click="selectOrganizationType(option)"
        >
          <template #prepend-icon>
            <span class="main-statistics__tab-icon">
              <IconDone v-if="sectionData.organizationType.slug === option.slug" />
            </span>
          </template>
          {{ option.name }}
        </AButton>
      </div>

      <ASelect
        v-model="sectionData.city"
        :options="cityOptions"
        search-placeholder="Поиск..."
        placeholder="Место обучения"
        use-server-search
        with-search
        item-text="name"
        item-value="slug"
        size="medium"
        class="main-statistics__select"
        @change="handleCityChange"
        @search="handleCitiesSearch"
      />

      <div class="main-statistics__wrapper">
        <AButton :to="path" is-link class="main-statistics__button" size="small" variant="secondary" @click.stop
          >Подобрать</AButton
        >
      </div>
    </header>

    <ul class="main-statistics__list">
      <li v-for="item in cardsList" :key="item.icon" class="main-statistics__item">
        <MainStatisticCard v-bind="item" />
      </li>
    </ul>
  </section>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ASelect from '~/components/_ui/a-select.vue';
import { useApiCities } from '@/composables/api/';
import IconDone from '~/components/_icons/IconDone.vue';

const indexStore = useIndexStore();
const orgTypeOptions = [
  {
    name: 'Колледжи',
    slug: 'college'
  },
  {
    name: 'Вузы',
    slug: 'university'
  }
];
const DEFAULT_CITY = { name: 'Выберите город', slug: null };

const sectionData = reactive({
  organizationType: orgTypeOptions[0],
  city: DEFAULT_CITY,
  citySearch: null
});

const citiesParams = ref({ orderBy: 'sort', perPage: 16, name: sectionData.citySearch || undefined });
const citiesQuery = useApiCities(citiesParams);
await citiesQuery.suspense();
const cityOptions = computed(() => citiesQuery.data.value || []);
const refreshCities = () => {
  citiesParams.value.name = sectionData.citySearch || undefined;
  citiesQuery.refetch();
};

const params = reactive({
  type: sectionData.organizationType.slug,
  city_slug: indexStore.city?.slug || undefined
});

const selectOrganizationType = (option) => {
  sectionData.organizationType = option;
  params.type = option.slug;
};

const path = computed(() =>
  params.city_slug
    ? `/${params.type === 'college' ? 'ssuz' : 'vuz'}/city/${params.city_slug}/`
    : `/${params.type === 'college' ? 'ssuz' : 'vuz'}/`
);

const handleCitiesSearch = async (value) => {
  sectionData.citySearch = value;
  refreshCities();
};

const handleCityChange = (slug) => {
  params.city_slug = slug;
};

const cardsList = computed(() => [
  {
    name: sectionData.organizationType.slug === 'college' ? 'Колледжей' : 'Вузов',
    count: params.type === 'college' ? 3377 : 1330,
    icon: 'program'
  },
  { name: 'Специальностей', count: 116602, icon: 'college' },
  { name: 'Бюджетных мест', count: 1565951, icon: 'budget' },
  { name: 'Платных мест', count: 7893690, icon: 'pay_places' }
]);
</script>

<style lang="scss" scoped>
.main-statistics {
  &__header {
    width: 100%;
    display: flex;
    gap: to-rem(8);
    margin-bottom: to-rem(24);
    flex-direction: column;

    @media (min-width: 1024px) {
      flex-direction: row;
      gap: to-rem(12);
    }
  }

  &__tabs {
    display: flex;
    gap: to-rem(8);
    flex-direction: column;
    flex: 2;

    @media (min-width: 1024px) {
      flex-direction: row;
      gap: to-rem(12);
    }
  }

  &__tab.a-button {
    display: flex;
    align-items: center;
    gap: to-rem(8);
    flex: 1;
    height: to-rem(40) !important;
    min-height: to-rem(40) !important;
    max-height: to-rem(40) !important;
    border-radius: to-rem(8);
    padding: 0 to-rem(16);
    background-color: var(--base-white) !important;
    border: to-rem(1) solid var(--base-gray-20) !important;
    font-weight: 600;
    font-size: to-rem(14);
    line-height: to-rem(20);
    color: var(--base-black) !important;
    transition: all 0.2s ease;
    cursor: pointer;
    justify-content: flex-start;

    &:hover {
      background-color: var(--base-gray-10) !important;
    }

    &.active {
      background-color: var(--base-yellow) !important;
      border-color: var(--base-yellow) !important;
    }
  }

  &__tab-icon {
    width: to-rem(12);
    height: to-rem(12);
    border-radius: 50%;
    border: to-rem(1.5) solid var(--base-gray-40);
    background-color: transparent;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;

    svg {
      width: to-rem(8);
      height: to-rem(8);
    }
  }

  &__tab.active &__tab-icon {
    background-color: var(--base-black);
    border-color: var(--base-black);
  }

  &__select,
  &__wrapper {
    flex: 1;
    height: to-rem(40);
  }

  &__wrapper {
    display: block;
  }

  &__button {
    width: 100%;
    height: to-rem(40);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);

    @media (min-width: 768px) {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }

    @media (min-width: 1024px) {
      display: flex;
      flex-direction: row;
    }
  }

  :deep(.a-select__input) {
    height: inherit;
  }

  &__item {
    flex: 1;
  }
}
</style>
