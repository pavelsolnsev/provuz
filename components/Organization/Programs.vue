<template>
  <section class="org-programs">
    <ATitle tag="h3" class="org-programs__title" size="xl">Программы {{ storeApi.organizationData.short_name }}</ATitle>

    <div class="org-programs__tabs">
      <ATabs v-model="selectTab" :items="tabs" />
    </div>

    <ul v-if="storeApi.organizationSpecialitiesData.length" class="org-programs__list">
      <li v-for="item in storeApi.organizationSpecialitiesData" :key="item.id" class="org-programs__item">
        <OrganizationProgramCard
          :breadcrumbs="getBreadcrumbs(item)"
          :name="item.profile || item.speciality?.name || ''"
          :chips="getChips(item)"
          @action="handleCard(item)"
        />
      </li>
    </ul>
    <p v-else class="org-programs__message">Ничего не найдено</p>

    <footer class="org-programs__actions">
      <AButton
        is-link
        :to="{
          path: route.path + 'program',
          query: {
            level: storeIndex.path === 'vuz' ? selectTab || undefined : undefined,
            base: storeIndex.path === 'vuz' ? undefined : selectTab
          }
        }"
        variant="n-outline"
        @click.stop
        >Все программы</AButton
      >
    </footer>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import ATabs from '~/components/_ui/a-tabs.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useApiStore } from '~/store/api';
import { LEVELS, BASES, LEVEL_DEFAULT } from '~/shared/constants';
import { useApiOrganizationSpecialities } from '@/composables/api';

const storeApi = useApiStore();
const storeIndex = useIndexStore();

const route = useRoute();

const tabs = ref(storeIndex.path === 'vuz' ? LEVELS : BASES);
const selectTab = ref(storeIndex.path === 'vuz' ? LEVELS[0].slug : BASES[0].slug);
const isHideEge = computed(() => route.path.startsWith('/vuz') && !!selectTab.value);

const specParams = computed(() => ({
  page: 1,
  organization_id: storeApi.organizationData?.id || undefined,
  limit: 3,
  level_slug: storeIndex.path === 'vuz' ? selectTab.value || LEVEL_DEFAULT : undefined,
  base_slug: storeIndex.path === 'vuz' ? undefined : selectTab.value,
  orderBy: 'random',
  with: 'okso6,okso3,form,faculty'
}));

await useApiOrganizationSpecialities(specParams).suspense();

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
    label: storeIndex.path === 'vuz' ? 'Бюджет мин.' + (!isHideEge.value ? ' ЕГЭ' : '') : 'Бюджет ср. атт',
    chips: [budget_place_count ? `от ${budget_place_count}` : '-']
  });

  result.push({
    label: storeIndex.path === 'vuz' ? 'Платно мин.' + (!isHideEge.value ? ' ЕГЭ' : '') : 'Платно ср. атт',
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
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'card_mainprogram_button_start');

  const programName = item.profile || item.speciality?.name || '';

  storeIndex.landParams = {
    entity_type: storeApi.organizationData?.has_lead_email_to ? 'Organization' : 'OrganizationSpeciality',
    entity_id: storeApi.organizationData?.has_lead_email_to ? storeApi.organizationData?.id : item.id,
    term: `card`,
    content: `Программа: ${programName}`,
    ymAction: 'card_mainprogram_button_success'
  };
  storeIndex.isOpenLendModal = true;
};
</script>

<style lang="scss" scoped>
.org-programs {
  margin-bottom: to-rem(40);

  &__title {
    margin-bottom: to-rem(24);
  }

  &__tabs {
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }

    &::-webkit-scrollbar {
      width: 0;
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
