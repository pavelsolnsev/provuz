<template>
  <div class="faculty-card">
    <NuxtLink v-if="path && false" :to="path" :prefetch="false" class="faculty-card__link" />
    <div class="faculty-card__left">
      <div v-if="breadcrumbs?.length" class="faculty-card__breadcrumbs">
        <template v-for="(item, index) in breadcrumbs" :key="index">
          <template v-if="item.active">
            <p :class="{ active: item.active }" class="faculty-card__breadcrumb">{{ item.name }}</p>
            &nbsp;/&nbsp;
          </template>

          <span v-else class="faculty-card__breadcrumb" :class="{ large: item.large }">{{ item.name }}</span>
        </template>
      </div>

      <NuxtLink :to="path" :prefetch="false" class="faculty-card__title">{{ name }}</NuxtLink>

      <p v-if="counts" class="faculty-card__counts">
        {{ counts[0]?.value }} {{ counts[0]?.label }} / {{ counts[1]?.value }} {{ counts[1]?.label }}
      </p>

      <p class="faculty-card__subscription font-xs">
        <slot name="subscription" />
      </p>

      <ul class="faculty-card__points">
        <li class="faculty-card__point">
          <span class="faculty-card__point-title"
            >Бюджет {{ storeIndex.path === 'vuz' ? 'мин. ЕГЭ' : 'ср. атт.' }}:</span
          >
          <span class="faculty-card__point-value">
            {{
              data.faculty_specialities_min_budget_score
                ? `от ${data.faculty_specialities_min_budget_score}`
                : data.budget_att_min_score
                ? `от ${data.budget_att_min_score}`
                : '-'
            }}
          </span>
        </li>
        <li class="faculty-card__point">
          <span class="faculty-card__point-title"
            >Платно {{ storeIndex.path === 'vuz' ? 'мин. ЕГЭ' : 'ср. атт.' }}:</span
          >
          <span class="faculty-card__point-value">
            {{
              data.faculty_specialities_min_commercial_score
                ? `от ${data.faculty_specialities_min_commercial_score}`
                : data.commercial_att_min_score
                ? `от ${data.commercial_att_min_score}`
                : '-'
            }}
          </span>
        </li>
        <li class="faculty-card__point">
          <span class="faculty-card__point-title">Стоимость / год:</span>
          <span class="faculty-card__point-value">{{
            useCost(data?.faculty_specialities_min_cost) ? `от ${useCost(data?.faculty_specialities_min_cost)}` : '-'
          }}</span>
        </li>
      </ul>
    </div>

    <div class="faculty-card__right">
      <div class="faculty-card__actions">
        <AButton
          class="faculty-card__button faculty-card__button--apply"
          label="Подробнее"
          variant="n-outline"
          block
          @click="openMore"
        />
        <AButton
          class="faculty-card__button faculty-card__button--apply"
          label="Поступить"
          variant="n-primary"
          block
          @click="openModalLead"
        />
      </div>

      <div class="faculty-card__triggers">
        <NuxtLink :to="button.path" class="faculty-card__link">Программы</NuxtLink>&nbsp;
        <span class="faculty-card__count">({{ button.label }})</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';

const storeIndex = useIndexStore();
const storeApi = useApiStore();

const props = defineProps({
  breadcrumbs: {
    type: Array,
    default: () => {
      return [];
    }
  },
  path: {
    type: [Object, String],
    default: null
  },
  name: {
    type: String,
    required: true
  },
  button: {
    type: Object,
    default: null
  },
  /**
   * @example
   * [{ label: 'Бюджет' chips: ['78 мест'] }]
   */
  infoList: {
    type: Array,
    default: null
  },
  /**
   * @example
   * [{ label: 'Стоимость обучения' count: '150 000₽ в год' }]
   */
  blockItems: {
    type: Array,
    default: null
  },

  counts: {
    type: Array,
    default: null
  },
  data: {
    type: Object,
    default: () => {
      return {};
    }
  }
});

const openModalLead = () => {
  const programName = props.data.name || props.data.profile || props.data.speciality?.name || '';

  const isProgram = props.data.profile || props.data.speciality;
  const prefix = isProgram ? 'Программа: ' : 'Факультет: ';

  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'faculty_program_button_start');
  storeIndex.landParams = {
    entity_type: storeApi.organizationData?.has_lead_email_to ? 'Organization' : 'OrganizationSpeciality',
    entity_id: storeApi.organizationData?.has_lead_email_to ? props.data.parent_id : props.data.id,
    term: `card`,
    direction: programName,
    content: `${prefix}${programName}`,
    ymAction: 'faculty_program_button_success'
  };
  storeIndex.isOpenLendModal = true;
};

const openMore = async () => {
  await navigateTo(props.button.path);
};
</script>

<style lang="scss">
.faculty-card {
  display: flex;
  background-color: var(--base-white);
  padding: to-rem(16);
  border: to-rem(1) solid var(--base-gray-20);
  border-radius: var(--border-radius-x2);
  box-shadow: 0 0 24px 0 rgba(207, 207, 207, 0.25);
  gap: to-rem(24);
  flex-direction: column;

  @media (min-width: 768px) {
    flex-direction: row;
    gap: to-rem(32);
  }

  &__left {
    flex: 1;
  }

  &__right {
    display: flex;
    flex-direction: column;

    @media (min-width: 768px) {
      width: to-rem(171);
    }
  }

  &__topline {
    display: flex;
    gap: to-rem(16);
    flex-direction: column;

    @media (min-width: 768px) {
      gap: to-rem(24);
      flex-direction: row;
    }

    @media (min-width: 1024px) {
      gap: to-rem(24);
      flex-direction: row;
    }
  }

  &__bottomline {
    margin-top: to-rem(20);

    @media (min-width: 768px) {
      margin-top: to-rem(16);
      padding-top: to-rem(16);
      border-top: to-rem(1) solid var(--base-gray-20);
    }

    @media (min-width: 1024px) {
      margin-top: to-rem(16);
      padding-top: to-rem(16);
      border-top: to-rem(1) solid var(--base-gray-20);
    }
  }

  &__actions {
    align-items: center;
    gap: to-rem(8);
    display: flex;
    flex-direction: row;
    margin-bottom: to-rem(20);

    @media (min-width: 768px) {
      display: block;
      flex-direction: column;
      margin-bottom: to-rem(16);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(20);
    }
  }

  &__button {
    flex: 1;

    &--apply {
      @media (min-width: 768px) {
        margin-bottom: to-rem(8);
      }
    }
  }

  &__points {
    display: flex;
    flex-wrap: wrap;
    gap: to-rem(16);
    font-size: to-rem(14);
    margin-top: to-rem(24);

    @media (min-width: 1024px) {
      margin-top: to-rem(32);
      font-size: to-rem(16);
    }
  }

  &__point {
    font-size: to-rem(14);
    flex-basis: calc(100% / 2 - 16px);

    @media (min-width: 768px) {
      flex: 1;
    }

    &-title {
      color: var(--base-gray-80);
      display: block;
      margin-bottom: to-rem(4);
    }

    &-value {
      color: var(--base-black);
      font-weight: 700;
      font-size: to-rem(16);
    }
  }

  &__title {
    font-size: to-rem(18);
    font-weight: bold;
    margin-bottom: to-rem(8);
    display: inline-block;
  }

  &__breadcrumbs {
    display: flex;
    font-size: to-rem(14);
    font-style: italic;
    margin-bottom: to-rem(16);
  }

  &__breadcrumb.active {
    color: var(--base-blue);
    font-weight: 500;
  }

  &__durations {
    display: flex;
    flex-direction: row;
    gap: to-rem(12);
    order: 0;
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      flex-direction: column;
    }

    @media (min-width: 1024px) {
      flex-direction: column;
      order: 1;
      margin-bottom: to-rem(0);
    }
  }

  &__duration {
    flex: 1;
    font-size: to-rem(14);

    &:last-child {
      margin-bottom: 0;
    }

    @media (min-width: 768px) {
      text-align: right;
      margin-bottom: to-rem(12);
    }

    @media (min-width: 1024px) {
      text-align: right;
      margin-bottom: to-rem(12);
    }

    &-title {
      color: var(--base-gray-80);
      margin-bottom: to-rem(4);
    }

    &-value {
      font-weight: bold;
      color: var(--base-blue);
      font-size: 16px;
    }
  }

  &__description {
    font-size: to-rem(14);
  }

  &__subscription {
    font-size: to-rem(14);
  }

  &__triggers {
    margin-bottom: to-rem(16);
  }

  &__link {
    font-size: to-rem(14);
    line-height: 167%;
    color: var(--base-black);
    text-decoration: underline dashed;
    text-underline-offset: 3px;
  }

  &__count {
    font-size: to-rem(14);
    line-height: 167%;
    color: var(--base-black);
    text-decoration: dashed;
  }
}
</style>
