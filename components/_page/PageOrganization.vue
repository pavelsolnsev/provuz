<template>
  <PPage css-class="page-organization">
    <template #breadcrumbs>
      <ABreadcrumb :items="breadcrumbs" :schema="false" />
    </template>

    <OrganizationBanner />

    <template v-if="storeApi.organizationData?.organization_specialities_count">
      <ANavigation :items="navItems" class="page-organization__navigation" />

      <slot />
    </template>
    <OrganizationDefault v-else />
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
import { useApiOrganizationCardPage } from '@/composables/api';

const storeApi = useApiStore();
const storeIndex = useIndexStore();
const storeFilter = useFilterStore();
const route = useRoute();

if (!route.params.slug) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Organization Slug Not Found ---',
    fatal: true
  });
}

const params = {
  type: storeIndex.path === 'vuz' ? 'university' : storeIndex.path === 'ssuz' ? 'college' : undefined,
  with: 'city'
};

const { error: organizationError } = await useApiOrganizationCardPage(route.params.slug, params).suspense();

if (organizationError) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Organization Not Found ---',
    fatal: true
  });
}

if (!storeApi.organizationData?.organization_specialities_count && route.name !== `${storeIndex.path}-slug`) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- This path Not Found ---',
    fatal: true
  });
}

const navItems = [
  {
    title: storeIndex.path === 'vuz' ? 'О вузе' : 'О колледже',
    name: `${storeIndex.path}-slug`,
    link: storeIndex.path ? `/${storeIndex.path}/${storeApi.organizationData?.slug}/` : '',
    visible: true
  },
  {
    title: 'Программы',
    name: 'program',
    link: storeIndex.path ? `/${storeIndex.path}/${storeApi.organizationData?.slug}/program/` : '',
    visible: true
  },
  {
    title: 'Предметы ЕГЭ',
    name: 'ege',
    link: storeIndex.path ? `/${storeIndex.path}/${storeApi.organizationData?.slug}/ege/` : '',
    visible: storeIndex.path === 'vuz'
  },
  {
    title: 'Специальности',
    name: 'spec',
    link: storeIndex.path ? `/${storeIndex.path}/${storeApi.organizationData?.slug}/spec/` : '',
    visible: true
  },
  {
    title: 'Факультеты',
    name: 'faculty',
    link: storeIndex.path ? `/${storeIndex.path}/${storeApi.organizationData?.slug}/faculty/` : '',
    visible: storeApi.organizationData?.active_faculties_count > 1
  },
  {
    title: 'Контакты',
    name: 'contacts',
    link: storeIndex.path ? `/${storeIndex.path}/${storeApi.organizationData?.slug}/contacts/` : '',
    visible: true
  }
].filter((i) => i.visible);

const findItem = navItems.find((el) => route.path.split('/').includes(el.name)) || {
  title: ': Абитуриентам'
};

storeIndex.navigateItem = findItem;

const breadcrumbs = computed(() =>
  [
    {
      title: storeIndex.path === 'vuz' ? 'Вузы России' : 'Колледжи России',
      path: storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`,
      visible: true
    },
    {
      title: `${storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : ''} ${
        storeApi.organizationData?.subject?.name_variations.p_roditelny
      }`,
      path: `${storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`}region/${storeApi.organizationData?.subject?.slug + '/'}`,
      visible: !(
        storeApi.organizationData?.subject?.slug === 'moskva' ||
        storeApi.organizationData?.subject?.slug === 'sankt-peterburg'
      )
    },
    {
      title: `${storeIndex.path === 'vuz' ? 'Вузы' : storeIndex.path === 'ssuz' ? 'Колледжи' : ''} ${
        storeApi.organizationData?.city?.name_variations.p_roditelny
      }`,
      path: `${storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`}city/${storeApi.organizationData?.city?.slug + '/'}`,
      visible: true
    }
  ].filter((b) => !!b.visible)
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
const metaAdditional = computed(() => {
  const result = useMetaTitle(storeFilter.metaTitles);

  return result;
});

const metaSpec = computed(() =>
  storeFilter.currentQuery.spec && storeFilter.specialitiesItem
    ? `специальности «${storeFilter.specialitiesItem?.name}»`
    : ''
);

const metaGroup = computed(() =>
  route.query.group ? ' ' + storeFilter.directions.find((i) => i.slug === route.query.group)?.name.toLowerCase() : ''
);

const metaForm = computed(() => {
  const result = FORMS.find((f) => f.slug === storeFilter.currentQuery.form)?.name.toLowerCase();

  return result ? ' ' + result : '';
});

const metaMap = computed(() => {
  return new Map([
    [
      'ssuz-slug',
      {
        title:
          storeApi.organizationData?.short_name +
          ': Абитуриентам, ' +
          storeApi.organizationData?.city.name +
          ' - ' +
          storeApi.organizationData?.name,
        description:
          `Информация для абитуриентов ` +
          useCurrentYear() +
          ` года о поступлении в ` +
          storeApi.organizationData?.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          `: специальности, поиск программ, проходной балл аттестата, факультеты, приемная комиссия и контакты на карте`
      }
    ],
    [
      'vuz-slug',
      {
        title:
          storeApi.organizationData?.short_name +
          ': Абитуриентам, ' +
          storeApi.organizationData?.city.name +
          ' - ' +
          storeApi.organizationData?.name,
        description:
          `Информация для абитуриентов ` +
          useCurrentYear() +
          ` года о поступлении в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          `: специальности, поиск программ, проходные баллы ЕГЭ, факультеты, приемная комиссия и контакты на карте`
      }
    ],
    [
      'ssuz-slug-spec',
      {
        title: `Специальности ` + storeApi.organizationData.short_name + ', ' + storeApi.organizationData?.city.name,

        description:
          `Специальности ` +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          // eslint-disable-next-line max-len
          ` найденные в лицензии на образовательную деятельность по уровням профессии СПО и специальности СПО`
      }
    ],
    [
      'vuz-slug-spec',
      {
        title: `Специальности ` + storeApi.organizationData.short_name + ', ' + storeApi.organizationData?.city.name,
        description:
          `Специальности ` +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          // eslint-disable-next-line max-len
          ` найденные в лицензии на образовательную деятельность по уровням бакалавриата, специалитета, магистратуры и аспирантуры`
      }
    ],
    [
      'ssuz-slug-faculty',
      {
        title:
          `Подразделения (факультеты) ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name,
        description:
          `Подразделения (факультеты) ` +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          // eslint-disable-next-line max-len
          `: контакты, реализуемые специальности и образовательные программы, контрольные цифры приема`
      }
    ],
    [
      'vuz-slug-faculty',
      {
        title:
          `Подразделения (факультеты) ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name,
        description:
          `Подразделения (факультеты) ` +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          // eslint-disable-next-line max-len
          `: контакты, реализуемые специальности и образовательные программы, контрольные цифры приема`
      }
    ],
    [
      'ssuz-slug-contacts',
      {
        title: `Контакты ` + storeApi.organizationData.short_name + ', ' + storeApi.organizationData?.city.name,
        description:
          `Контакты ` +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          // eslint-disable-next-line max-len
          `: все факультеты и другие подразделения с адресами, телефонами на карте`
      }
    ],
    [
      'vuz-slug-contacts',
      {
        title: `Контакты ` + storeApi.organizationData.short_name + ', ' + storeApi.organizationData?.city.name,
        description:
          `Контакты ` +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          // eslint-disable-next-line max-len
          `: все факультеты и другие подразделения с адресами, телефонами на карте`
      }
    ],
    [
      'ssuz-slug-program',
      {
        title:
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          metaGroup.value +
          ` программы обучения ` +
          (metaBase.value ? metaBase.value : '') +
          (metaSpec.value ? metaSpec.value : '') +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value,
        description:
          useCapitalizeFirstLetter(metaGroup.value.slice(1)) +
          (metaGroup.value ? ` программы обучения ` : `Программы обучения `) +
          (metaBase.value ? metaBase.value : '') +
          (metaSpec.value ? metaSpec.value : '') +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value
      }
    ],
    [
      'vuz-slug-program',
      {
        title:
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          metaGroup.value +
          ` программы обучения ` +
          metaLevel.value +
          metaSpec.value +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value,
        description:
          useCapitalizeFirstLetter(metaGroup.value.slice(1)) +
          (metaGroup.value ? ` программы обучения (профили) ` : `Программы обучения (профили) `) +
          metaLevel.value +
          metaSpec.value +
          useCurrentYear() +
          ` года в ` +
          storeApi.organizationData.short_name +
          ', ' +
          storeApi.organizationData?.city.name +
          (metaAdditional.value ? ` с ` + metaAdditional.value : '') +
          metaForm.value
      }
    ],
    [
      'vuz-slug-ege',
      {
        title: `Программы ${storeApi.organizationData.short_name} по ЕГЭ${
          storeIndex.additionalEgeTitle ? ': ' + storeIndex.additionalEgeTitle : ''
        }`,
        description: `Программы обучения в ${storeApi.organizationData.short_name},
         на которые можно поступить по предметам ЕГЭ${
           storeIndex.additionalEgeTitle ? ': ' + storeIndex.additionalEgeTitle : ''
         }`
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
.page-organization {
  &__navigation {
    margin-bottom: to-rem(40);
  }
}
</style>
