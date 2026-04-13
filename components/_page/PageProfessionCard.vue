<template>
  <PPage>
    <template #breadcrumbs>
      <ABreadcrumb :items="breadcrumbs" />
    </template>

    <div class="profession-card">
      <ProfessionsBanner :data="data" />
      <ProfessionsLead :name="data.name" :title="data.title" :id="data.id" />
      <ProfessionsNavigation :items="navigationList" />
      <template v-if="firstList?.length">
        <ProfessionsBlock
          v-for="(block, index) in firstList"
          :id="`block${index + 1}`"
          :key="index"
          :item="block"
          :data="data"
        />
      </template>
      <ProfessionsRelated
        v-if="parents?.length || children?.length"
        :id="relatedId"
        :parents="parents"
        :children="children"
      />
      <template v-if="secondList?.length">
        <ProfessionsBlock
          v-for="(block, index) in secondList"
          :id="secondListIds(index)"
          :key="index"
          :item="block"
          :data="data"
        />
      </template>
    </div>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import { useApiProfessionsBySlug } from '~/composables/api';

const storeApi = useApiStore();
const route = useRoute();
const params = computed(() => ({
  with: 'categories,parents,children'
}));
await useApiProfessionsBySlug(route.params.profSlug, params).suspense();
const data = computed(() => storeApi.professionsBySlug?.data || []);
const articles = computed(() =>
  data.value.article?.length
    ? data.value.article.filter(
        (article) =>
          ![
            'Вступление',
            'Профессиональный праздник',
            'Где учиться',
            'Известные российские представители профессии'
          ].includes(article.block)
      )
    : []
);
const parents = computed(() => data.value?.parents || []);
const children = computed(() => data.value?.children || []);
const breadcrumbs = [{ title: 'Профессии', path: '/prof' }, { title: data.value?.name }];

const sortedArticles = (desiredBlocks) => {
  const orderMap = {};
  desiredBlocks.forEach((blockName, index) => {
    orderMap[blockName] = index;
  });

  return [...articles.value]
    .filter((article) => desiredBlocks.includes(article.block))
    .sort((a, b) => {
      const indexA = orderMap[a.block] !== undefined ? orderMap[a.block] : 100;
      const indexB = orderMap[b.block] !== undefined ? orderMap[b.block] : 100;
      return indexA - indexB;
    });
};

const firstList = computed(() => sortedArticles(['Кто такой', 'Зарплата', 'Чем занимается']));
const secondList = computed(() =>
  sortedArticles([
    'Какими качествами должен обладать',
    'Плюсы и минусы профессии',
    'Диплом',
    'Специализация',
    'Перспективы карьерного роста в профессии',
    'Где может работать'
  ])
);
const relatedId = computed(() => () => {
  if (!firstList.value?.length) return `block${0}`;

  return `block${firstList.value.length + 1}`;
});
const secondListIds = computed(() => (index) => {
  if (!firstList.value?.length && !secondList.value?.length) return `block${0}`;

  if (!firstList.value?.length && secondList.value?.length)
    return `block${0 + index + (parents.value?.length || children.value?.length ? 2 : 0)}`;

  return `block${firstList.value.length + index + (parents.value?.length || children.value?.length ? 2 : 0)}`;
});

const navigationList = computed(() => [
  ...firstList.value,
  { id: 1000, title: 'Связанные профессии' },
  ...secondList.value
]);

useSeoMeta({
  title: data.value.title,
  description: data.value.description,
});
</script>

<style lang="scss" scoped>
.profession-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: to-rem(16);
}
</style>
