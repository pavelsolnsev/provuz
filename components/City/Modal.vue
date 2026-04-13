<template>
  <APopup popup-class="city-popup" @close="emit('close')">
    <ATitle tag="h2" class="city-popup__title">Выберите город</ATitle>

    <AInput v-model="search" placeholder="Поиск по городу" class="city-popup__search" @input="searchCity">
      <template #prepend>
        <IconSearchModal />
      </template>
      <template #append>
        <IconLoader v-if="pending" />
      </template>
    </AInput>

    <div class="city-popup__container">
      <ul v-if="cities?.length" class="city-popup__list">
        <li v-for="item in cities" :key="item.id" class="city-popup__item">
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
      class="city-popup__button"
      label="Показать все"
      variant="secondary"
      @click.stop
    />
  </APopup>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import AInput from '~/components/_ui/a-input.vue';
import APopup from '~/components/_ui/a-popup.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiCities } from '@/composables/api/';
import IconSearchModal from '~/components/_icons/IconSearchModal.vue';
import IconLoader from '~/components/_icons/IconLoader.vue';

const emit = defineEmits(['close']);

const storeIndex = useIndexStore();
const search = ref(null);
const citiesParams = ref({
  orderBy: 'sort',
  perPage: 16,
  with: 'subject',
  name: search.value || undefined
});
const citiesQuery = useApiCities(citiesParams);
await citiesQuery.suspense();
const cities = computed(() => citiesQuery.data.value || []);

const routeTo = computed(() => (storeIndex.path === 'ssuz' ? 'ssuz-city' : 'vuz-city'));

const changeCity = (city) => {
  storeIndex.city = city;
  storeIndex.subject = {};
  emit('close');
};

const searchCity = useDebounce(async () => {
  refresh();
}, 1000);
</script>

<style lang="scss">
.city-popup {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  width: 100%;
  height: 100%;
  left: 0;
  right: 0;
  top: 0;
  border-radius: 0;
  overflow: auto;

  @media (min-width: 1024px) {
    width: to-rem(573);
    min-height: 0;
    max-height: 100vh;
    height: to-rem(410);
    left: 50%;
    top: to-rem(83);
    transform: translate(-50%);
  }

  .popup__close {
    top: to-rem(12);
    right: to-rem(12);
    padding: 0;
    width: to-rem(32);
    height: to-rem(32);
  }

  &__title {
    font-size: to-rem(22);
    line-height: to-rem(30);
    font-weight: 600;
    margin-bottom: to-rem(24);
    max-width: to-rem(187);

    @media (max-width: 768px) {
      margin-top: to-rem(30);
      max-width: none;
    }
  }

  &__search {
    margin-bottom: to-rem(24);
  }

  &__container {
    height: 100%;
    margin-bottom: to-rem(24);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(14);
    overflow-y: auto;
    scrollbar-color: var(--base-blue) var(--base-gray-10);
    max-height: to-rem(396);
    overflow: auto;

    @media (min-width: 1024px) {
      overflow: auto;
    }
  }

  &__item {
    width: 100%;
    font-size: to-rem(16);
    font-weight: 500;
    color: var(--base-gray-80);

    &:hover {
      text-decoration: underline;
      color: var(--base-gray-60);
    }
  }

  &__button {
    width: 100%;
  }
}
</style>
