<template>
  <template v-if="true"></template>
</template>

<script setup>
import { FORMS } from '~/shared/constants';
import { useIndexStore } from '~/store/index';
import { useFilterStore } from '~/store/filter';

const storeIndex = useIndexStore();
const storeFilter = useFilterStore();

const directionTitle = computed(() =>
  storeFilter.directions && !!storeFilter.directions.length && storeFilter.currentQuery.group
    ? storeFilter.currentQuery.state
      ? storeFilter.getDirectionBySlug(storeFilter.currentQuery.group).name.toLowerCase() + ' '
      : storeFilter.getDirectionBySlug(storeFilter.currentQuery.group).name + ' '
    : ''
);

const stateTitle = computed(() => (storeFilter.currentQuery.state ? 'Государственные ' : ''));

const typeTitle = computed(() => {
  const type = storeIndex.path === 'vuz' ? 'вузы' : 'колледжи';
  return storeFilter.currentQuery.group
    ? type + ' '
    : storeFilter.currentQuery.state
    ? type + ' '
    : useCapitalizeFirstLetter(type) + ' ';
});

const cityTitle = computed(() =>
  storeIndex.city && !!Object.keys(storeIndex.city).length ? storeIndex.city?.name_variations?.p_roditelny : 'России'
);

const levelsMap = new Map([
  ['mag', 'c магистратурой'],
  ['phd', 'c аспирантурой'],
  ['9', 'после 9 класса'],
  ['11', 'после 11 класса']
]);

const levelTitle = computed(() =>
  storeFilter.currentQuery.level
    ? ' ' + levelsMap.get(storeFilter.currentQuery.level)
    : storeFilter.currentQuery.spec
    ? ' со специальностью'
    : ''
);

const specTitle = computed(() =>
  storeFilter.currentQuery.spec && storeFilter.specialitiesItem ? ` «${storeFilter.specialitiesItem?.name}»` : ''
);

const additionalTitle = computed(() => {
  const result = useMetaTitle(storeFilter.metaTitles);
  return result ? ', ' + result : '';
});

const formTitle = computed(() => {
  const result = FORMS.find((f) => f.slug === storeFilter.currentQuery.form)?.name.toLowerCase();

  return result ? ' ' + result : '';
});

const title = computed(
  () =>
    stateTitle.value +
    directionTitle.value +
    typeTitle.value +
    cityTitle.value +
    levelTitle.value +
    specTitle.value +
    additionalTitle.value +
    formTitle.value
);

useSeoMeta({ title: title.value });
</script>
