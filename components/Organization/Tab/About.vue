<template>
  <section class="org-tab-about">
    <ATitle tag="h2" class="org-tab-about__title" size="2xl"
      >{{ storeApi.organizationData.short_name }}: Абитуриентам</ATitle
    >

    <OrganizationEgeScores />
    <OrganizationPrograms />
    <LazyOrganizationEvents hydrate-on-visible class="org-tab-about__section" />
    <LazyOrganizationGallery hydrate-on-visible class="org-tab-about__section" />
    <LazyOrganizationInformation hydrate-on-visible />
    <LazyOrganizationReviews hydrate-on-visible />
    <LazyOrganizationContactInfo hydrate-on-visible />

    <LazyBlogRecommended
      hydrate-on-visible
      :data="recommendedQuery?.data.value?.data || []"
      :short-name="storeApi.organizationData.short_name"
    />
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { useApiStore } from '~/store/api';
import { useApiArticles } from '@/composables/api';
import { useIndexStore } from '~/store/index';

const storeApi = useApiStore();
const storeIndex = useIndexStore();

// Получение рекомендуемых статей
const recommendedParams = computed(() => ({
  section: 'summary',
  category_slug: storeIndex.path === 'vuz' ? 'vuz' : 'kolledzh',
  organization_id: storeApi.organizationData?.id,
  perPage: 6,
  orderBy: '-published_at',
  is_active: true,
  with: ['image', 'categories', 'vote_counts', 'view_counts'].join()
}));

const recommendedQuery = useApiArticles(recommendedParams);
await recommendedQuery.suspense();
</script>

<style lang="scss">
.org-tab-about {
  &__title {
    padding-bottom: to-rem(24);
    margin-bottom: to-rem(40);
    border-bottom: to-rem(1) solid var(--base-gray-20);
  }

  &__section {
    margin-bottom: to-rem(40);
  }
}
</style>
