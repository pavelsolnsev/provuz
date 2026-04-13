<template>
  <AChips :data="chipsData" :is-hide-clear="isClearable" @click-item="removeChipsItem" @clear="clearChips" />
</template>

<script setup>
import AChips from '~/components/_ui/a-chips.vue';
import { FILTER_LEVELS, FILTER_BASES, FORMS, ADDITIONALLY } from '@/shared/constants';
import { useIndexStore } from '~/store/index';
import { useFilterStore } from '~/store/filter';

const route = useRoute();
const router = useRouter();
const storeIndex = useIndexStore();
const storeFilter = useFilterStore();

defineProps({
  isHideClear: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'university'
  }
});

const emit = defineEmits(['remove-item', 'clear']);

const chipsLevelData = computed(() =>
  route.query.level
    ? { ...FILTER_LEVELS.find((l) => l.slug === route.query.level), type: 'level' }
    : { slug: 'all', name: 'Высшее образование', type: 'level', disabled: true }
);

const chipsBaseData = computed(() =>
  route.query.base
    ? { ...FILTER_BASES.find((l) => l.slug === route.query.base), type: 'base' }
    : { slug: 'all', name: 'Все программы', type: 'base', disabled: true }
);

const chipsFormData = computed(() =>
  route.query.form
    ? { ...FORMS.find((f) => f.slug === route.query.form), type: 'form' }
    : { slug: 'all', name: 'Все формы', type: 'form', disabled: true }
);

const chipsGroupData = computed(() => {
  const findDirections = storeFilter.directions.find((el) => el.slug === storeFilter.currentQuery.group);

  return route.query.group && !route.query.spec && findDirections ? [{ ...findDirections, type: 'group' }] : [];
});

const chipsBudgetData = computed(() =>
  route.query.budget ? [{ name: 'Бюджетные места', type: 'budget', id: Math.random().toFixed(3) }] : []
);

const chipsSpecialtiesData = computed(() =>
  route.query.spec ? [{ ...storeFilter.specialitiesItem, type: 'spec' }] : []
);

const chipsAdditionallyData = computed(() => {
  const result = [];

  ['mil', 'atvuz', 'host', 'state'].forEach((key) => {
    if (route.query[key]) {
      const item = { ...ADDITIONALLY.find((i) => i.slug === key), type: key };

      result.push(item);
    }
  });

  return result;
});

const chipsData = computed(() => [
  storeIndex.path === 'vuz' ? chipsLevelData.value : chipsBaseData.value,
  chipsFormData.value,
  ...chipsGroupData.value,
  ...chipsSpecialtiesData.value,
  ...chipsBudgetData.value,
  ...chipsAdditionallyData.value
]);

const isClearable = computed(() => chipsData.value.length === 2 && chipsData.value.every((c) => c.slug === 'all'));

const removeChipsItem = (item) => {
  emit('remove-item', item);
  storeFilter.params[item.type] = undefined;

  if (route.query[item.type]) {
    router.replace({
      query: {
        ...route.query,
        page: undefined,
        [item.type]: undefined,
        spec: ['spec', 'level'].includes(item.type) ? undefined : route.query?.spec
      }
    });
  }
};

const clearChips = () => {
  emit('clear');
  router.replace({ query: {} });
};
</script>
