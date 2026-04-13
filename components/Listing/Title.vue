<template>
  <ATitle tag="h1">{{ title }}</ATitle>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { FORMS } from '~/shared/constants';
import { useIndexStore } from '~/store/index';
import { useFilterStore } from '~/store/filter';
import { useListingSeoVuz, useListingSeoCollege } from '~/composables/useListingSeo';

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

const cityOrSubjectTitle = computed(() =>
  (storeIndex.city && !!Object.keys(storeIndex.city).length) ||
  (storeIndex.subject &&
    !!Object.keys(storeIndex.subject).length &&
    storeIndex.subject.slug !== 'moskva' &&
    storeIndex.subject.slug !== 'sankt-peterburg')
    ? storeIndex.city && !!Object.keys(storeIndex.city).length
      ? storeIndex.city?.name_variations?.p_roditelny
      : storeIndex.subject?.name_variations?.p_roditelny
    : 'России'
);

const levelsMap = new Map([
  ['mag', 'c магистратурой'],
  ['phd', 'c аспирантурой'],
  ['9', 'после 9 класса'],
  ['11', 'после 11 класса']
]);

const baseTitle = computed(() =>
  storeFilter.currentQuery.base ? ' ' + levelsMap.get(storeFilter.currentQuery.base) : ''
);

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

  return result;
});

const formTitle = computed(() => {
  const result = FORMS.find((f) => f.slug === storeFilter.currentQuery.form)?.name.toLowerCase();

  return result ? ' ' + result : '';
});

// TODO: check if only atvuz chosen
const isOnlyAtVuz = computed(
  () => storeFilter.metaTitles.filter((i) => i).length === 1 && storeFilter.metaTitles[3] !== ''
);

const title = computed(
  () =>
    stateTitle.value +
    directionTitle.value +
    typeTitle.value +
    cityOrSubjectTitle.value +
    baseTitle.value +
    levelTitle.value +
    specTitle.value +
    (additionalTitle.value
      ? levelTitle.value
        ? `, ${additionalTitle.value}`
        : isOnlyAtVuz.value
        ? ` ${additionalTitle.value}`
        : ` с ${additionalTitle.value}`
      : '') +
    formTitle.value
);

// Мета-теги из useListingSeo
// Вызываем оба composables на верхнем уровне (Nuxt requires this)
const seoVuz = useListingSeoVuz();
const seoCollege = useListingSeoCollege();
const isUniversity = computed(() => storeIndex.path === 'vuz');

const metaTitle = computed(() => (isUniversity.value ? seoVuz.title.value : seoCollege.title.value));
const metaDescription = computed(() => (isUniversity.value ? seoVuz.metaDescription.value : seoCollege.metaDescription.value));

useSeoMeta({
  title: metaTitle,
  description: metaDescription,
});
</script>
