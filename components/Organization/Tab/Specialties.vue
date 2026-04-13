<template>
  <section class="org-tab-specialties">
    <ATitle v-if="!isInSection" tag="h2" class="org-tab-specialties__title" size="2xl">{{ sectionData.title }}</ATitle>

    <ATitle tag="h3" class="font-ml org-tab-specialties__subtitle" size="xl">{{ sectionData.subtitle }}</ATitle>

    <div v-if="licenseCards?.length" class="org-tab-specialties__cards">
      <OrganizationTabLicenseCard
        v-for="item in licenseCards"
        :key="item.id"
        :title="item.name"
        :number="`№ ${item.number} от ${useDate(item.issued_at)}`"
      />
    </div>

    <ATabs v-model="tabValue" class="org-tab-specialties__tabs" :items="tabs" />

    <ATitle tag="h3" class="font-ml org-tab-specialties__table-title" size="xl" :title="tableTitle" />

    <div v-if="computedSpecialitiesData?.length" class="org-tab-specialties__list">
      <SpecialtiesCard
        v-for="spec in computedSpecialitiesData"
        :key="spec.code"
        :data="spec"
        :code="spec.code"
        :group-name="spec.group_name"
        :name="spec.name"
        :score-budget="spec.organization_specialities_min_budget_score"
        :score-commercial="spec.organization_specialities_min_commercial_score"
        :cost="spec.organization_specialities_min_cost"
        :program-path="getProgramPath(spec.code)"
        :program-count="spec.organization_specialities_count"
        :org-count="spec.organizations_count"
        :faculty-count="spec.faculties_count"
      >
        <template #actions>
          <AButton
            label="Подробнее"
            variant="n-outline"
            block
            class="org-tab-specialties__button"
            @click="navigateTo(getProgramPath(spec.code))"
          />
          <AButton
            label="Поступить"
            variant="n-primary"
            block
            class="org-tab-specialties__button"
            @click="
              openModalLead({
                id: spec.okso6_id || spec.okso3_id,
                type: spec.okso6_id ? 'Okso6' : spec.okso3_id ? 'Okso3' : undefined,
                name: spec.name
              })
            "
          />
        </template>
      </SpecialtiesCard>
    </div>
    <p v-else class="org-tab-specialties__message">Ничего не найдено</p>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import ATabs from '~/components/_ui/a-tabs.vue';
import AButton from '~/components/_ui/a-button.vue';
import { LEVELS, LEVELS_CRUTCH, LEVEL_DEFAULT } from '~/shared/constants';
import { useApiStore } from '~/store/api';
import { useApiAccreditations, useApiLicenses, useApiOrganizationCardPageSpecialities } from '~/composables/api';

defineProps({
  isInSection: {
    type: Boolean,
    default: false
  }
});

const storeApi = useApiStore();
const storeIndex = useIndexStore();

const tabValue = ref(storeIndex.path === 'vuz' ? LEVELS[0].slug : LEVELS_CRUTCH[0].slug);
const tabs = ref(storeIndex.path === 'vuz' ? LEVELS : LEVELS_CRUTCH);

const tableTitle = computed(() => tabs.value?.find((tab) => tab.slug === tabValue.value)?.name || '');

const sectionData = {
  title: `Специальности ${storeApi.organizationData?.short_name}`,
  subtitle: 'Лицензия и аккредитация'
};

const cardsParams = computed(() => ({ organization_id: storeApi.organizationData.id }));
const specialtiesParams = computed(() => ({
  orderBy: storeIndex.path === 'vuz' ? undefined : '-name',
  level_slug: tabValue.value || LEVEL_DEFAULT,
  organization_id: undefined
}));

await Promise.all([
  useApiAccreditations(cardsParams).suspense(),
  useApiLicenses(cardsParams).suspense(),
  useApiOrganizationCardPageSpecialities(storeApi.organizationData.slug, specialtiesParams).suspense()
]);

const licenses = ref(storeApi.licensesData);
const accreditations = ref(storeApi.accreditationsData);

const computedSpecialitiesData = computed(
  () => storeApi.organizationCardPageSpecialitiesData?.filter((i) => i.organization_specialities_count) || []
);

const getProgramPath = (specCode) => ({
  name: storeApi.organizationData.type === 'college' ? 'ssuz-slug-program' : 'vuz-slug-program',
  params: { slug: storeApi.organizationData.slug },
  query: { level: storeIndex.path === 'vuz' ? tabValue.value || undefined : undefined, spec: specCode }
});

const licenseCards = computed(() => {
  let result = [];

  if (!licenses.value && !accreditations.value?.length) {
    return result;
  }

  if (licenses.value && accreditations.value?.length) {
    result = [...licenses.value.map((el) => ({ ...el, name: 'Государственная лицензия' }))];
  }

  const acc = accreditations.value.sort((a, b) => new Date(b.issued_at) - new Date(a.issued_at))[0];

  return [...result, { ...acc, name: 'Государственная аккредитация' }];
});

const openModalLead = (params) => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'card_spec_button_start');
  const orgName = storeApi.organizationData?.short_name || storeApi.organizationData?.name || '';

  storeIndex.landParams = {
    entity_type: storeApi.organizationData?.has_lead_email_to ? 'Organization' : params.type,
    entity_id: storeApi.organizationData?.has_lead_email_to ? storeApi.organizationData?.id : params.id,
    term: `card_${orgName}`,
    utm_campaign: 'special_organization',
    city: (storeIndex.city?.name ? storeIndex.city?.name + ' - ' : '') + params.name,
    content: `Специальность: ${params.name}`,
    ymAction: 'card_spec_button_success'
  };
  storeIndex.isOpenLendModal = true;
};
</script>

<style lang="scss">
.org-tab-specialties {
  &__title {
    padding-bottom: to-rem(32);
    margin-bottom: to-rem(32);
    border-bottom: to-rem(1) solid var(--base-gray-20);
  }

  &__subtitle {
    margin-bottom: to-rem(24);
  }

  &__tabs {
    margin-bottom: to-rem(24);
  }

  &__cards {
    display: flex;
    flex-direction: column;
    gap: to-rem(24);
    margin-bottom: to-rem(48);

    @media (min-width: 768px) {
      display: grid;
      gap: to-rem(24);
      grid-template-columns: repeat(auto-fit, minmax(to-rem(445), 1fr));
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);
    margin-bottom: to-rem(64);

    @media (min-width: 1024px) {
      gap: to-rem(16);
    }
  }

  &__button {
    flex: 1;

    @media (min-width: 768px) {
      flex: initial;
    }
  }

  &__table-title {
    margin-bottom: to-rem(40);

    @media (max-width: 574px) {
      font-size: to-rem(22);
      line-height: to-rem(28);
    }
  }

  &__message {
    font-weight: 500;
    font-size: to-rem(24);
    line-height: to-rem(32);
    margin-bottom: to-rem(64);

    @media (min-width: 768px) {
      font-size: to-rem(32);
      line-height: to-rem(40);
    }
  }
}
</style>
