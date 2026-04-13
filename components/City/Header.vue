<template>
  <div class="city-header__wrapper">
    <div class="city-header">
      <div class="city-header__header">
        <ATitle tag="h2" class="city-header__title">Выберите город</ATitle>

        <button class="city-header__close" @click="emit('close')">
          <IconClose color="var(--base-gray-40)" />
        </button>
      </div>

      <div class="city-header__search-wrapper">
        <AInput v-model="search" placeholder="Поиск по городу" class="city-header__search" @input="searchCity">
          <template #prepend>
            <IconSearchModal />
          </template>
          <template #append>
            <IconLoader v-if="searchLoading" />
          </template>
        </AInput>

        <ul v-if="showSearchItems" class="city-header__search-list">
          <li v-for="item in citiesSearch" :key="item.id" class="city-header__search-item">
            <NuxtLink
              :to="{
                path: `/${storeIndex.path === 'ssuz' ? storeIndex.path : 'vuz'}/city/${item.slug}/`
              }"
              :prefetch="false"
              @click="changeCity(item)"
              >{{ item.name }}</NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="city-header__container">
        <ul v-if="cities?.length" class="city-header__list">
          <li v-for="item in cities" :key="item.id" class="city-header__item">
            <NuxtLink
              :to="{
                path: `/${storeIndex.path === 'ssuz' ? storeIndex.path : 'vuz'}/city/${item.slug}/`
              }"
              :prefetch="false"
              @click="changeCity(item)"
              >{{ item.name }}</NuxtLink
            >
          </li>
        </ul>
      </div>

      <AButton
        :to="{ name: routeTo }"
        is-link
        class="city-header__button"
        label="Показать все города"
        variant="secondary"
        @click.stop="emit('close')"
      />
    </div>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import AInput from '~/components/_ui/a-input.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiCities } from '@/composables/api/';
import IconClose from '~/components/_icons/IconClose.vue';
import IconSearchModal from '~/components/_icons/IconSearchModal.vue';
import IconLoader from '~/components/_icons/IconLoader.vue';

const emit = defineEmits(['close']);

const storeIndex = useIndexStore();
const citiesParams = ref({ orderBy: 'sort', perPage: 16, with: 'subject' });
const citiesQuery = useApiCities(citiesParams);
const citiesSearchParams = ref({ orderBy: 'sort', perPage: 16, with: 'subject' });
const citiesSearchQuery = useApiCities(citiesSearchParams);
await citiesQuery.suspense();
const cities = computed(() => citiesQuery.data.value || []);
const citiesSearch = computed(() => citiesSearchQuery.data.value || []);
const routeTo = computed(() => (storeIndex.path === 'ssuz' ? 'ssuz-city' : 'vuz-city'));

// Search
const search = ref(null);
const showSearchItems = ref(false);
const searchLoading = ref(false);

const changeCity = (city) => {
  storeIndex.city = city;
  storeIndex.subject = {};
  emit('close');
};

const searchCity = useDebounce(async () => {
  if (!search.value) {
    showSearchItems.value = false;
    return;
  }
  searchLoading.value = true;
  citiesSearchParams.value = {
    orderBy: 'sort',
    perPage: 16,
    with: 'subject',
    name: search.value || undefined
  };
  await citiesSearchQuery.refetch();

  showSearchItems.value = true;
  searchLoading.value = false;
}, 1000);
</script>

<style lang="scss">
.city-header {
  padding-top: to-rem(12);
  padding-bottom: to-rem(36);

  &__title {
    font-size: to-rem(26);
    line-height: to-rem(32);
    font-weight: 600;

    @media (max-width: 768px) {
      margin-top: to-rem(30);
      max-width: none;
    }
  }

  &__header {
    margin-top: to-rem(16);
    display: flex;
    justify-content: space-between;
    margin-bottom: to-rem(24);
  }

  &__close {
    background-color: transparent;
    border: none;
    cursor: pointer;
  }

  &__search {
    width: 100%;

    &-wrapper {
      position: relative;
      margin-bottom: to-rem(24);
    }

    &-list {
      position: absolute;
      transform: translateY(to-rem(8));
      background-color: var(--base-white);
      padding: to-rem(12) to-rem(16);
      display: flex;
      flex-direction: column;
      gap: to-rem(12);
      width: 100%;
      border-radius: var(--border-radius-x3);
      box-shadow: 0px 4px 24px 0px #a5a5a540;
      overflow: auto;
      max-height: to-rem(255);

      padding-right: to-rem(20);
    }

    &-item {
      font-size: to-rem(14);
      line-height: to-rem(22);
      transition: color 0.3s ease;

      a:hover {
        color: var(--base-blue);
      }
    }
  }

  &__container {
    height: 100%;
    margin-bottom: to-rem(24);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: to-rem(14);
    overflow-y: auto;
    scrollbar-color: var(--base-blue) var(--base-gray-10);

    @media (min-width: 1024px) {
      overflow: auto;
    }
  }

  &__item {
    font-size: to-rem(16);
    line-height: to-rem(24);
    font-weight: 500;
    color: var(--base-gray-80);

    &:hover {
      text-decoration: underline;
      color: var(--base-gray-60);
    }
  }

  &__button {
    width: to-rem(186);
  }
}
</style>
