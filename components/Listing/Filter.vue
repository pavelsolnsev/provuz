<template>
  <div class="listing-filter" :class="cssClass">
    <div class="listing-filter__block">
      <ATitle tag="div" class="listing-filter__header">{{
        storeIndex.path === 'vuz' ? 'Уровень образования' : 'База поступления'
      }}</ATitle>
      <div class="listing-filter__container">
        <ARadioGroup
          v-if="storeIndex.path === 'vuz'"
          v-model="filterData.level"
          :options="levelsData"
          :options-excluded="zeroFilters.level"
          name="levelOptions"
          trigger-position="left"
          with-links
          with-links-name="level"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          class="listing-filter__group"
          @update:model-value="handleChange('level')"
        />
        <ARadioGroup
          v-else
          v-model="filterData.base"
          :options="levelsData"
          :options-excluded="zeroFilters.base"
          name="baseOptions"
          trigger-position="left"
          with-links
          with-links-name="base"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          class="listing-filter__group"
          @click="handleChange('base')"
        />
      </div>
    </div>

    <div class="listing-filter__block">
      <ATitle tag="div" class="listing-filter__header" size="xs">Направления</ATitle>
      <div class="listing-filter__container">
        <ARadioGroup
          v-model="filterData.group"
          :options="directionsData"
          :options-excluded="zeroFilters.group"
          item-id="slug"
          name="groupOptions"
          trigger-position="left"
          toggler
          toggler-text="направлений"
          with-links
          with-links-name="group"
          :with-links-params="{ ...routePath, spec: undefined }"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          :is-hide-excluded-options="isHideZero"
          class="listing-filter__group"
          @update:model-value="handleChange('group')"
        />
      </div>
    </div>
    <div class="listing-filter__block">
      <ATitle tag="div" class="listing-filter__header" size="xs">Специальности</ATitle>
      <div class="listing-filter__container">
        <ARadioGroup
          v-model="filterData.spec"
          :options="specialitiesData"
          :options-excluded="zeroFilters.spec"
          name="specOptions"
          trigger-position="left"
          toggler
          toggler-text="спец."
          item-id="code"
          with-links
          with-links-name="spec"
          :with-links-params="{ ...routePath, group: undefined }"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          :is-hide-excluded-options="isHideZero"
          class="listing-filter__group"
          @update:model-value="handleChange('spec')"
        />
      </div>
    </div>

    <div v-if="!hideFields.includes('budget')" class="listing-filter__block">
      <div class="listing-filter__container">
        <ACheckbox
          v-model="filterData.budget"
          :disabled="zeroFilters.budget"
          label-text="Бюджетные места"
          with-links
          with-links-name="budget"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          @change="handleChange"
        />
      </div>
    </div>

    <div class="listing-filter__block">
      <ATitle tag="div" class="listing-filter__header" size="xs">Форма обучения</ATitle>
      <div class="listing-filter__container">
        <ARadioGroup
          v-model="filterData.form"
          :options="formsData"
          :options-excluded="zeroFilters.form"
          name="formOptions"
          trigger-position="left"
          class="listing-filter__group"
          with-links
          with-links-name="form"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          @click="handleChange"
        />
      </div>
    </div>

    <div v-if="!hideFields.includes('additionally')" class="listing-filter__block">
      <ATitle tag="div" class="listing-filter__header" size="xs">Дополнительно</ATitle>
      <div class="listing-filter__container">
        <ACheckbox
          v-model="filterData.state"
          :disabled="zeroFilters.state"
          label-text="Государственный"
          with-links
          with-links-name="state"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          @change="handleChange"
        />
        <ACheckbox
          v-if="!hideFields.includes('atvuz') && storeIndex.path === 'ssuz'"
          v-model="filterData.atvuz"
          :disabled="zeroFilters.atvuz"
          label-text="При вузах"
          with-links
          with-links-name="atvuz"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          @change="handleChange"
        />
        <ACheckbox
          v-if="!hideFields.includes('mil') && storeIndex.path === 'vuz'"
          v-model="filterData.mil"
          :disabled="zeroFilters.mil"
          label-text="Военная кафедра"
          with-links
          with-links-name="mil"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          @change="handleChange"
        />
        <ACheckbox
          v-if="!hideFields.includes('host')"
          v-model="filterData.host"
          :disabled="zeroFilters.host"
          label-text="Общежитие"
          with-links
          with-links-name="host"
          :with-links-params="routePath"
          :with-links-order="FILTER_ORDER_ATTRIBUTES"
          @change="handleChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import ARadioGroup from '~/components/_ui/a-radio-group.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { FILTER_LEVELS, FILTER_BASES, FORMS, FILTER_ORDER_ATTRIBUTES } from '@/shared/constants';

const route = useRoute();

const storeIndex = useIndexStore();
const storeFilter = useFilterStore();
const emit = defineEmits(['change']);

defineProps({
  type: {
    type: String,
    default: 'university'
  },
  cssClass: {
    type: [String, Object],
    default: null
  },
  hideFields: {
    type: Array,
    default: () => []
  },
  zeroFilters: {
    type: Object,
    default: () => {
      return {};
    }
  },
  isHideZero: {
    type: Boolean,
    default: false
  }
});

const formsData = computed(() => FORMS);
const levelsData = computed(() => (storeIndex.path === 'vuz' ? FILTER_LEVELS : FILTER_BASES));
const directionsData = computed(() => [{ id: 0, name: 'Все направления', slug: undefined }, ...storeFilter.directions]);
const specialitiesData = computed(() => [
  { id: 0, code: undefined, name: 'Все специальности' },
  ...storeFilter.specialities
]);

const routePath = computed(() => {
  let result = {};

  for (let key in route.query) {
    if (route.query[key] === 'true') {
      result[key] = 'y';
    } else {
      result[key] = route.query[key];
    }
  }

  return result;
});

const filterData = computed(() => ({
  level: FILTER_LEVELS.find((f) => f.slug === route.query.level) || FILTER_LEVELS[0],
  base: FILTER_BASES.find((f) => f.slug === route.query.base) || FILTER_BASES[0],
  form: FORMS.find((f) => f.slug === route.query.form) || FORMS[0],
  group: route.query.group
    ? directionsData.value?.find((f) => f.slug === route.query.group) || undefined
    : { id: 0, name: 'Выберите направление', slug: undefined },
  spec: route.query.spec
    ? specialitiesData.value?.find((f) => f.code === route.query.spec) || undefined
    : { id: 0, name: 'Выберите специальность', code: undefined },
  budget: !!route.query.budget,
  state: !!route.query.state,
  atvuz: !!route.query.atvuz,
  mil: !!route.query.mil,
  host: !!route.query.host
}));

const handleChange = (type) => {
  if (type === 'level') {
    emit('change', {
      level: filterData.value.level.slug || undefined,
      base: filterData.value.base.slug || undefined,
      group: undefined,
      spec: undefined,
      form: undefined,
      budget: undefined,
      state: undefined,
      mil: undefined,
      atvuz: undefined,
      host: undefined
    });
  } else {
    emit('change', {
      level: filterData.value.level.slug === '' ? undefined : filterData.value.level.slug,
      base: filterData.value.base.slug === '' ? undefined : filterData.value.base.slug,
      group: filterData.value.group.slug === '' || type === 'spec' ? undefined : filterData.value.group.slug,
      spec: filterData.value.spec?.code === '' || type === 'group' ? undefined : filterData.value.spec?.code,
      form: filterData.value.form.slug === 'default' ? undefined : filterData.value.form.slug,
      budget: filterData.value.budget ? 'y' : undefined,
      state: filterData.value.state ? 'y' : undefined,
      atvuz: filterData.value.atvuz ? 'y' : undefined,
      mil: filterData.value.mil ? 'y' : undefined,
      host: filterData.value.host ? 'y' : undefined
    });
  }
};
</script>

<style lang="scss">
.listing-filter {
  border-radius: var(--border-radius-x2);
  padding: to-rem(16);
  border: to-rem(1) solid var(--base-gray-20);
  background-color: var(--base-white);

  &__block {
    margin-bottom: to-rem(32);

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__header {
    font-size: to-rem(16);
    font-weight: 500;
    margin-bottom: to-rem(12);
  }

  &__container {
    gap: to-rem(8);
    display: flex;
    flex-direction: column;
  }
}
</style>
