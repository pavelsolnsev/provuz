<template>
  <article>
    <div
      class="org-card"
      :class="{
        'bottom-section': data.two_diplomas_description
      }"
    >
      <NuxtLink v-if="path" :to="path" :prefetch="false" class="org-card__link" />
      <div class="org-card__topline">
        <div class="org-card__left">
          <div v-if="breadcrumbs?.length" class="org-card__breadcrumbs">
            <template v-for="(item, index) in breadcrumbs" :key="index">
              <template v-if="item.active">
                <p :class="{ active: item.active }" class="org-card__breadcrumb">{{ item.name }}</p>
              </template>

              <span v-else class="org-card__breadcrumb" :class="{ large: item.large }">
                &nbsp;/&nbsp;{{ item.name }}</span
              >
            </template>
          </div>

          <NuxtLink :to="path" :prefetch="false" class="org-card__title">
            <ATitle tag="h2">
              {{ name }}
            </ATitle>
          </NuxtLink>

          <p v-if="counts" class="org-card__counts">
            {{ counts[0]?.value }} {{ counts[0]?.label }} / {{ counts[1]?.value }} {{ counts[1]?.label }}
          </p>

          <!-- eslint-disable vue/no-v-html -->
          <div v-if="data?.description" class="org-card__description" v-html="data?.description"></div>

          <ul class="org-card__points">
            <li class="org-card__point">
              <span class="org-card__point-title"
                >Бюджет {{ storeIndex.path === 'vuz' ? 'мин. ' + (!isHideEge ? ' ЕГЭ' : '') : 'ср. атт.' }}:</span
              >
              <span class="org-card__point-value">
                {{ data.budget_score ? `от ${data.budget_score}` : '-' }}
              </span>
            </li>
            <li class="org-card__point">
              <span class="org-card__point-title"
                >Платно {{ storeIndex.path === 'vuz' ? 'мин. ' + (!isHideEge ? ' ЕГЭ' : '') : 'ср. атт.' }}:</span
              >
              <span class="org-card__point-value">
                {{ data.commercial_score ? `от ${data.commercial_score}` : '-' }}
              </span>
            </li>
            <li class="org-card__point">
              <span class="org-card__point-title">Стоимость / год:</span>
              <span class="org-card__point-value">{{ useCost(data?.cost) ? useCost(data?.cost) : '-' }}</span>
            </li>
          </ul>
        </div>

        <div class="org-card__right">
          <div class="org-card__actions">
            <AButton
              class="org-card__button org-card__button--apply"
              label="Поступить"
              variant="n-primary"
              block
              @click="openModalLead"
            />
          </div>
          <div class="org-card__durations">
            <div class="org-card__duration">
              <div class="org-card__duration-title">Срок обучения</div>
              <div class="org-card__duration-value">{{ useDuration(data?.duration) }}</div>
            </div>
            <div class="org-card__duration">
              <div class="org-card__duration-title">Форма обучения</div>
              <div class="org-card__duration-value">{{ forms[data?.form_id] }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="org-card__bottomline">
        <div>
          <p class="org-card__subscription">
            <slot name="subscription" />
          </p>

          <p v-if="data?.special_discipline" class="org-card__discipline">
            {{ data.special_discipline }}
          </p>
        </div>
      </div>
    </div>

    <footer v-if="data.two_diplomas_description" class="org-card__footer">
      <strong>Программа двух дипломов:</strong> {{ data.two_diplomas_description }}
    </footer>
  </article>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ATitle from '~/components/_ui/a-title.vue';

const storeIndex = useIndexStore();
const storeApi = useApiStore();
const route = useRoute();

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
  },
  isCustomButton: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['click-action']);

const isHideEge = computed(() => route.path.startsWith('/vuz') && route.query.level);

const openModalLead = () => {
  if (props.isCustomButton) {
    emit('click-action');
    return;
  }

  const programName = props.data.name || props.data.profile || props.data.speciality?.name || '';

  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'card_program_button_start');
  storeIndex.landParams = {
    entity_type: storeApi.organizationData?.has_lead_email_to ? 'Organization' : 'OrganizationSpeciality',
    entity_id: storeApi.organizationData?.has_lead_email_to ? storeApi.organizationData?.id : props.data.id,
    term: `card`,
    direction: programName,
    content: `Программа: ${programName}`,
    ymAction: 'card_program_button_success'
  };
  storeIndex.isOpenLendModal = true;
};

const forms = {
  1: 'Очно',
  2: 'Заочно',
  3: 'Очно-заочно',
  4: 'Дистанционно'
};
</script>

<style lang="scss">
.org-card {
  background-color: var(--base-white);
  padding: to-rem(16);
  border: to-rem(1) solid var(--base-gray-20);
  border-radius: var(--border-radius-x2);
  box-shadow: 0 0 24px 0 rgba(207, 207, 207, 0.25);

  &.bottom-section {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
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

  &__left {
    flex: 1;
  }

  &__discipline {
    margin-top: to-rem(20);
    font-size: to-rem(14);
    line-height: to-rem(22);

    @media (min-width: 768px) {
      margin-top: to-rem(8);
    }
  }

  &__right {
    display: flex;
    flex-direction: column;

    @media (min-width: 768px) {
      width: to-rem(171);
    }
  }

  &__actions {
    align-items: center;
    gap: to-rem(8);
    display: flex;
    flex-direction: row;
    order: 1;

    @media (min-width: 768px) {
      order: 0;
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

  &__triggers {
    margin-top: auto;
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

  &__points {
    display: flex;
    flex-wrap: wrap;
    gap: to-rem(16);
    font-size: to-rem(14);
    margin-top: to-rem(24);

    @media (min-width: 768px) {
      justify-content: space-between;
    }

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

  &__title h2 {
    font-size: to-rem(18);
    font-weight: bold;
    margin-bottom: to-rem(8);
    display: inline-block;
  }

  &__counts {
    font-size: to-rem(14);
    margin-bottom: to-rem(32);
  }

  &__breadcrumbs {
    display: flex;
    font-size: to-rem(14);
    font-style: italic;
    margin-bottom: to-rem(16);
  }

  &__breadcrumb {
    &.active {
      color: var(--base-blue);
      font-weight: 500;
    }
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

  &__footer {
    padding: to-rem(8) to-rem(16);
    display: flex;
    flex-direction: column;
    gap: to-rem(4);
    font-size: to-rem(14);
    line-height: to-rem(22);
    background-color: var(--base-gray-10);
    border: to-rem(1) solid var(--base-gray-20);
    border-top: none;
    border-bottom-left-radius: var(--border-radius-x2);
    border-bottom-right-radius: var(--border-radius-x2);

    @media (min-width: 768px) {
      flex-direction: row;
    }
  }
}
</style>
