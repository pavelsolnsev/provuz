<template>
  <PPage class="page-cities">
    <ABreadcrumb class="page-cities__breadcrumbs" :items="breadcrumbs" />
    <ATitle tag="h1" class="page-cities__title">{{ title }}</ATitle>

    <ul class="page-cities__items">
      <li v-for="item in cities" :key="item.id" class="page-cities__item">
        <NuxtLink
          class="page-cities__link"
          :to="{
            name:
              item.slug === 'moskva' || item.slug === 'sankt-peterburg'
                ? type === 'vuz'
                  ? 'vuz-city-citySlug'
                  : 'ssuz-city-citySlug'
                : type === 'vuz'
                ? 'vuz-region-subjectSlug'
                : 'ssuz-region-subjectSlug',
            params: {
              citySlug: item.slug === 'moskva' || item.slug === 'sankt-peterburg' ? item.slug : undefined,
              subjectSlug: item.slug !== 'moskva' && item.slug !== 'sankt-peterburg' ? item.slug : undefined
            }
          }"
          :prefetch="false"
        >
          {{ item.name }}
          <span class="page-cities__count">{{ item[type === 'vuz' ? 'university_count' : 'college_count'] }}</span>
        </NuxtLink>

        <template v-if="item.cities?.length">
          <template v-for="city in item.cities" :key="city.id">
            <template v-if="city.slug !== item.slug">
              ,
              <NuxtLink
                class="page-cities__link page-cities__city"
                :to="{
                  name: type === 'vuz' ? 'vuz-city-citySlug' : 'ssuz-city-citySlug',
                  params: { citySlug: city.slug }
                }"
                :prefetch="false"
              >
                {{ city.name }}
                <span class="page-cities__count small">{{
                  city[type === 'vuz' ? 'university_count' : 'college_count']
                }}</span>
              </NuxtLink>
            </template>
          </template>
        </template>
      </li>
    </ul>
  </PPage>
</template>

<script setup>
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';
import PPage from '~/components/_ui/p-page.vue';
import { useApiSubjects } from '@/composables/api/';
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    validator(v) {
      return ['vuz', 'ssuz'].includes(v);
    }
  }
});
useHead({
  bodyAttrs: {
    style: { 'background-color': 'white' }
  }
});

const breadcrumbs = computed(() => {
  if (props.type === 'vuz') {
    return [
      {
        title: 'Вузы России',
        path: `/vuz/`,
        visible: true
      },
      {
        title: 'Вузы в городах',
        visible: true
      }
    ];
  }

  if (props.type === 'ssuz') {
    return [
      {
        title: 'Колледжи России',
        path: `/ssuz/`,
        visible: true
      },
      {
        title: 'Колледжи в городах',
        visible: true
      }
    ];
  }

  return [];
});
const requestParams = {
  orderBy: 'sort',
  with: 'cities',
  perPage: 100,
  has_universities: props.type === 'vuz' || undefined,
  has_colleges: props.type === 'ssuz' || undefined
};

const subjectsParams = ref(requestParams);
const subjectsQuery = useApiSubjects(subjectsParams);
await subjectsQuery.suspense();
const cities = computed(() => subjectsQuery.data.value || []);
</script>

<style lang="scss">
.page-cities {
  &__breadcrumbs {
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      margin-top: to-rem(24);
      margin-bottom: to-rem(24);
    }
  }

  &__title {
    margin-bottom: to-rem(20);
  }

  &__items {
    margin-bottom: to-rem(48);
  }

  &__item {
    color: var(--base-blue);
    padding-top: to-rem(20);
    padding-bottom: to-rem(20);

    &:not(:last-child) {
      border-bottom: to-rem(1) solid var(--base-gray-20);
    }
  }

  &__link {
    font-size: to-rem(22);
    line-height: to-rem(30);
    font-weight: 500;
    display: inline-flex;
    gap: to-rem(8);

    &:hover:not(.page-cities__count) {
      color: var(--base-blue-hover);
    }

    @media (max-width: 768px) {
      font-size: to-rem(20);
      line-height: to-rem(28);
    }
  }

  &__count {
    position: relative;
    display: inline-flex;
    padding: to-rem(4) to-rem(5.5);
    background-color: var(--base-gray-20);
    font-size: to-rem(10);
    line-height: to-rem(14);
    min-width: to-rem(22);
    height: max-content;
    font-weight: 700;
    color: var(--color-text-primary);
    border-radius: to-rem(64);
    align-items: center;
    justify-content: center;

    &.small {
      min-width: to-rem(16);
      padding: to-rem(1) to-rem(5);
    }
  }

  &__city {
    font-size: to-rem(16);
    line-height: to-rem(24);

    @media (max-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }
}
</style>
