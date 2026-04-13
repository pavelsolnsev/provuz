<template>
  <section v-if="storeApi.facultiesData?.length" ref="section" class="org-tab-divisions">
    <ATitle tag="h2" class="org-tab-divisions__title" size="2xl"
      >Факультеты {{ storeApi.organizationData.short_name }}</ATitle
    >

    <ul v-if="storeApi.facultiesData?.length" class="org-tab-divisions__cards">
      <li v-for="item in storeApi.facultiesData" :key="item" class="org-tab-divisions__card">
        <FacultyTabProgram
          :data="item"
          :breadcrumbs="[{ name: storeApi.organizationData.short_name }]"
          :name="item.name"
          :path="route.path + item.slug"
          :button="{
            label: item.faculty_specialities_count,
            variant: 'secondary',
            path: route.path + item.slug + '/program/',
            disabled: !item.faculty_specialities_count
          }"
          :info-list="getInfoItems(item)"
          :block-items="getBlockItems(item)"
        />
      </li>
    </ul>

    <APagination
      :page="route.query?.page || 1"
      :total-visible="3"
      class="org-tab-divisions__pagination"
      :total="storeApi.facultiesMeta.last_page"
      @change="changePage"
    />
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import APagination from '~/components/_ui/a-pagination.vue';
import { useApiStore } from '~/store/api';
import { useApiFaculties } from '@/composables/api';

const storeApi = useApiStore();
const route = useRoute();
const section = ref(null);

const facultiesParams = computed(() => ({
  parent_id: storeApi.organizationData.id,
  type: 'faculty',
  perPage: 10,
  page: route.query.page || 1,
  is_published: true,
  has_programs: true,
  orderBy: 'programs-count',
  with: [
    'faculty_specialities_budget_places_sum',
    'faculty_specialities_commercial_places_sum',
    'faculty_unique_forms',
    'faculty_specialities_min_cost',
    'faculty_specialities_count',
    'faculty_specialities_min_budget_score',
    'faculty_specialities_min_commercial_score'
  ].join()
}));

await useApiFaculties(facultiesParams).suspense();

const changePage = () => {
  nextTick(() => {
    section.value.scrollIntoView({ behavior: 'smooth' });
  });
};

const getInfoItems = (item) => {
  const findBudget = item.faculty_specialities_has_budget_places ? 'Да' : 'Нет';
  const forms = item.faculty_unique_forms?.map((el) => el?.name);
  const findPaid = item.faculty_specialities_has_commercial_places ? 'Да' : 'Нет';

  const result = [
    { label: 'Бюджет', chips: [findBudget] },
    { label: 'Платно', chips: [findPaid] },
    { label: 'Формы обучения', chips: forms?.length ? forms : ['-'], large: true }
  ];
  return result;
};

const getBlockItems = ({ faculty_specialities_min_cost }) => {
  if (faculty_specialities_min_cost) {
    return [{ label: 'Стоимость обучения', count: `от ${useCost(faculty_specialities_min_cost)} в год` }];
  }

  return [{ label: 'Стоимость обучения', count: '-' }];
};

</script>

<style lang="scss">
.org-tab-divisions {
  margin-bottom: to-rem(64);

  &__title {
    margin-bottom: to-rem(24);
  }

  &__cards {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
    margin-bottom: to-rem(32);
  }

  &__pagination {
    width: 100%;

    ul {
      justify-content: center;
    }
  }
}
</style>
