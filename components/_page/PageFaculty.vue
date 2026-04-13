<template>
  <PPage css-class="page-faculty">
    <div class="page-faculty__breadcrumbs">
      <ABreadcrumb :items="breadcrumbs" :schema="false" />
    </div>
    <FacultyBanner />
    <ANavigation :items="navItems" class="page-faculty__navigation" />
    <slot />
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ANavigation from '~/components/_ui/a-navigation.vue';
import { FORMS } from '~/shared/constants';
import { useIndexStore } from '~/store/index';
import { useApiStore } from '~/store/api';
import { useFilterStore } from '~/store/filter';
import { useApiOrganizationCardPage, useApiFacultyCardPage } from '@/composables/api';

const storeApi = useApiStore();
const storeIndex = useIndexStore();
const storeFilter = useFilterStore();

const route = useRoute();

if (!route.params.slugFac) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Faculty Slug Not Found ---',
    fatal: true
  });
}

const facultyParams = computed(() => ({ with: 'city' }));

await useApiFacultyCardPage(route.params.slugFac, facultyParams).suspense();

if (!storeApi.facultyData) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Faculty Not Found ---',
    fatal: true
  });
}

const orgParams = {
  type: storeIndex.path === 'vuz' ? 'university' : storeIndex.path === 'ssuz' ? 'college' : undefined,
  with: 'city'
};

const { error: organizationError } = await useApiOrganizationCardPage(route.params.slug, orgParams).suspense();

if (organizationError) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Organization in Faculty Not Found ---',
    fatal: true
  });
}

if (storeApi.facultyData.parent_id !== storeApi.organizationData.id) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Parent id does not match ---',
    fatal: true
  });
}

const navItems = [
  {
    title: 'О подразделении',
    name: storeIndex.path === 'vuz' ? 'vuz-slug-faculty-slugFac' : 'ssuz-slug-faculty-slugFac',
    link: storeIndex.path ? `/${storeIndex.path}/${route.params?.slug}/faculty/${route.params.slugFac}/` : '',
    visible: true
  },
  {
    title: 'Программы',
    name: 'program',
    link: storeIndex.path ? `/${storeIndex.path}/${route.params?.slug}/faculty/${route.params.slugFac}/program/` : '',
    visible: true
  },
  {
    title: 'Предметы ЕГЭ',
    name: 'ege',
    link: storeIndex.path ? `/${storeIndex.path}/${route.params?.slug}/faculty/${route.params.slugFac}/ege/` : '',
    visible: storeIndex.path === 'vuz'
  },

  {
    title: 'Контакты',
    name: 'contacts',
    link: storeIndex.path ? `/${storeIndex.path}/${route.params?.slug}/faculty/${route.params.slugFac}/contacts/` : '',
    visible: true
  }
].filter((el) => el.visible);

const breadcrumbs = computed(() =>
  [
    {
      title: storeIndex.path === 'vuz' ? 'Вузы России' : 'Колледжи России',
      path: storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`,
      visible: true
    },
    {
      title: `${storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : ''} ${
        storeApi.facultyData.subject?.name_variations.p_roditelny
      }`,
      path: `${storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`}region/${storeApi.facultyData.subject?.slug + '/'}`,
      visible: !(
        storeApi.facultyData.subject?.slug === 'moskva' || storeApi.facultyData.subject?.slug === 'sankt-peterburg'
      )
    },
    {
      title: `${storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : ''} ${
        storeApi.facultyData.city?.name_variations.p_roditelny
      }`,
      path: `${storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`}city/${storeApi.facultyData.city?.slug + '/'}`,
      visible: true
    }
  ].filter((el) => el.visible)
);

const metaGroup = computed(() =>
  route.query.group ? storeFilter.directions.find((i) => i.slug === route.query.group)?.name.toLowerCase() : ''
);

const levelsMap = new Map([
  ['mag', 'магистратуры'],
  ['phd', 'аспирантуры'],
  ['9', 'после 9 класса'],
  ['11', 'после 11 класса']
]);

const metaBase = computed(() =>
  route.query.base ? levelsMap.get(route.query.base) + ' ' : 'среднего профессионального образования '
);

const metaLevel = computed(() => (route.query.level ? levelsMap.get(route.query.level) + ' ' : 'высшего образования '));

const metaSpec = computed(() =>
  storeFilter.currentQuery.spec && storeFilter.specialitiesItem
    ? ` специальности «${storeFilter.specialitiesItem?.name}» `
    : ''
);

const metaAdditional = computed(() => {
  const result = useMetaTitle(storeFilter.metaTitles);

  return result;
});

const metaForm = computed(() => {
  const result = FORMS.find((f) => f.slug === storeFilter.currentQuery.form)?.name.toLowerCase();

  return result ? ' ' + result : '';
});

const metaMap = computed(() => {
  return new Map([
    [
      'vuz-slug-faculty-slugFac',
      {
        title:
          storeApi.facultyData.name +
          ' ' +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name,
        description:
          `Информация для абитуриентов ` +
          useCurrentYear() +
          ` года о поступлении в ` +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          ` (` +
          storeApi.facultyData.name +
          `)` +
          `: специальности, программы обучения, проходные баллы ЕГЭ, стоимость`
      }
    ],
    [
      'ssuz-slug-faculty-slugFac',
      {
        title:
          storeApi.facultyData.name +
          ' ' +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name,
        description:
          `Информация для абитуриентов ` +
          useCurrentYear() +
          ` года о поступлении в ` +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          ` (` +
          storeApi.facultyData.name +
          `)` +
          `: специальности, программы обучения, проходной балл аттестата, стоимость`
      }
    ],
    [
      'vuz-slug-faculty-slugFac-contacts',
      {
        title:
          `Контакты ` +
          storeApi.facultyData.name +
          ' ' +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name,
        description:
          `Контакты ` +
          storeApi.facultyData.name +
          ` ` +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          `: адрес, телефон, сайт, электронная почта, точка на карте`
      }
    ],
    [
      'ssuz-slug-faculty-slugFac-contacts',
      {
        title:
          `Контакты ` +
          storeApi.facultyData.name +
          ' ' +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name,
        description:
          `Контакты ` +
          storeApi.facultyData.name +
          ` ` +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          `: адрес, телефон, сайт, электронная почта, точка на карте`
      }
    ],
    [
      'vuz-slug-faculty-slugFac-program',
      {
        title:
          storeApi.facultyData.name +
          ' ' +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          (metaGroup.value ? ' ' + metaGroup.value : metaGroup.value) +
          ` программы обучения ` +
          metaLevel.value +
          metaSpec.value +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value,
        description:
          useCapitalizeFirstLetter(metaGroup.value) +
          (metaGroup.value ? ` программы обучения (профили) ` : `Программы обучения (профили) `) +
          metaLevel.value +
          (metaSpec.value ? metaSpec.value : '') +
          useCurrentYear() +
          ` года ` +
          storeApi.facultyData.name +
          ` ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value
      }
    ],
    [
      'vuz-slug-faculty-slugFac-ege',
      {
        title: `Программы ${storeApi.facultyData.short_name} ${storeApi.organizationData.short_name} по ЕГЭ${
          storeIndex.additionalEgeTitle ? ': ' + storeIndex.additionalEgeTitle : ''
        }`,
        description: `Программы обучения в ${storeApi.facultyData.name} ${
          storeApi.organizationData.short_name
        }, на которые можно поступить по предметам ЕГЭ${
          storeIndex.additionalEgeTitle ? ': ' + storeIndex.additionalEgeTitle : ''
        }`
      }
    ],
    [
      'ssuz-slug-faculty-slugFac-program',
      {
        title:
          storeApi.facultyData.name +
          ` ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          (metaGroup.value ? ' ' + metaGroup.value : metaGroup.value) +
          ` программы обучения ` +
          metaBase.value +
          metaSpec.value +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value,
        description:
          useCapitalizeFirstLetter(metaGroup.value) +
          (metaGroup.value ? ` программы обучения ` : `Программы обучения `) +
          metaBase.value +
          (metaSpec.value ? metaSpec.value : '') +
          useCurrentYear() +
          ` года ` +
          storeApi.facultyData.name +
          ` ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.facultyData.city.name +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value
      }
    ]
  ]);
});

const metaTitle = computed(() => metaMap.value.get(route.name).title);
const metaDescription = computed(() => metaMap.value.get(route.name).description);

useSeoMeta({
  title: metaTitle,
  description: metaDescription,
});
</script>

<style lang="scss" scoped>
.page-faculty {
  &__breadcrumbs {
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      margin-top: to-rem(24);
      margin-bottom: to-rem(24);
    }
  }

  &__title {
    margin-bottom: to-rem(12);

    @media (min-width: 768px) {
      margin-bottom: to-rem(24);
    }
  }

  &__navigation {
    margin-bottom: to-rem(40);
  }
}
</style>
