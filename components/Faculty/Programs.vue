<template>
  <section class="faculty-programs">
    <ATitle tag="h3" class="faculty-programs__title" size="xl">Образовательные программы</ATitle>

    <div class="faculty-programs__tabs">
      <ATabs v-model="selectTab" :items="tabs" />
    </div>

    <ul v-if="storeApi.facultySpecialitiesData?.length" class="faculty-programs__list">
      <li v-for="item in storeApi.facultySpecialitiesData" :key="item.id" class="faculty-programs__item">
        <OrganizationProgramCard
          :breadcrumbs="getBreadcrumbs(item)"
          :name="item.profile || item.speciality?.name || ''"
          :chips="getChips(item)"
          @action="handleCard(item)"
        />
      </li>
    </ul>
    <p v-else class="faculty-programs__message">Ничего не найдено</p>

    <footer class="faculty-programs__actions">
      <AButton
        :to="{
          path: route.path + 'program',
          query: {
            level: storeIndex.path === 'vuz' ? selectTab || undefined : undefined,
            base: storeIndex.path !== 'vuz' ? selectTab || undefined : undefined
          }
        }"
        is-link
        variant="secondary"
        rounding
        @click.stop
        >Все программы</AButton
      >
    </footer>
  </section>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ATabs from '~/components/_ui/a-tabs.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { LEVELS, BASES, LEVEL_DEFAULT } from '~/shared/constants';
import { useApiFacultySpecialities } from '@/composables/api';

const route = useRoute();
const storeApi = useApiStore();
const storeIndex = useIndexStore();

const tabs = ref(storeIndex.path === 'vuz' ? LEVELS : BASES);
const selectTab = ref(tabs.value[0]?.slug);

const specParams = computed(() => ({
  page: 1,
  faculty_id: storeApi.facultyData?.id || undefined,
  limit: 3,
  level_slug: storeIndex.path === 'vuz' ? selectTab.value || LEVEL_DEFAULT : undefined,
  base_slug: storeIndex.path === 'vuz' ? undefined : selectTab.value,
  orderBy: 'random',
  with: 'okso6,okso3,form,faculty'
}));

await useApiFacultySpecialities(specParams).suspense();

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
    result.push({ name: faculty.name });
  }

  return result;
};

const getChips = ({ budget_place_count, commercial_score, form, cost }) => {
  const result = [];

  result.push({
    label: storeIndex.isUniversity ? 'Бюджет мин. ЕГЭ' : 'Бюджет ср. атт',
    chips: [budget_place_count ? `от ${budget_place_count}` : '-']
  });

  result.push({
    label: storeIndex.isUniversity ? 'Платно мин. ЕГЭ' : 'Платно ср. атт',
    chips: [commercial_score ? `от ${commercial_score}` : '-']
  });

  result.push({
    label: 'Стоимость / год',
    chips: [cost ? `от ${useCost(cost)}` : '-']
  });

  result.push({
    label: 'Форма обучения',
    chips: form ? [form.name] : ['-']
  });

  return result;
};

const handleCard = (item) => {
  const programName = item.profile || item.speciality?.name || item.name || '';

  storeIndex.landParams = {
    entity_type: 'Organization',
    entity_id: storeApi.facultyData?.has_lead_email_to ? storeApi.facultyData?.parent_id : item.id,
    term: `card`,
    content: `Программа: ${programName}`
  };
  storeIndex.isOpenLendModal = true;
};
</script>

<style lang="scss" scoped>
.faculty-programs {
  &__title {
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }
  }

  &__tabs {
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }
  }

  &__list {
    gap: to-rem(16);
    display: grid;
    grid-template-columns: 1fr;

    @media all and (min-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media all and (min-width: 1024px) {
      grid-template-columns: repeat(3, 1fr);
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

  &__actions {
    margin-top: to-rem(24);
    text-align: center;
  }
}
</style>
