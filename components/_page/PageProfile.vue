<template>
  <PPage>
    <ABreadcrumb :items="breadcrumbs" class="page-profile__breadcrumbs" />
    <ATitle tag="h1" class="page-profile__title">{{ sectionData?.title }}</ATitle>
    <ANavigation :items="tabsItems" class="page-profile__tabs" />

    <div class="page-profile__tab-content">
      <ClientOnly>
        <slot />
      </ClientOnly>
    </div>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import ATitle from '~/components/_ui/a-title.vue';
import ANavigation from '~/components/_ui/a-navigation.vue';
import { useApiUser } from '@/composables/api/';

const route = useRoute();
const authStore = useAuthStore();

if (!authStore.isAuth) {
  const userQuery = useApiUser();
  await userQuery.suspense();

  const payload = userQuery.data.value;

  if (payload && !(payload instanceof Error)) {
    authStore.user = payload;
  } else {
    throw createError({
      statusCode: 404,
      statusMessage: '--- User Not Found ---',
      fatal: true
    });
  }
}

const sectionData = reactive({
  title: 'Мой профиль'
});

const tabsItems = [
  { title: 'Профиль', link: { name: 'profile-personal' }, name: 'profile-personal' },
  { title: 'Избранные', link: { name: 'profile-favorites' }, name: 'profile-favorites' },
  { title: 'Списки сравнения', link: { name: 'profile-comparison-list' }, name: 'profile-comparison-list' }
];

const breadcrumbs = computed(() => tabsItems.filter((el) => el.link.name === route.name));
</script>

<style lang="scss">
.page-profile {
  &__breadcrumbs {
    margin-top: to-rem(16);
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      margin-top: to-rem(24);
      margin-bottom: to-rem(24);
    }
  }

  &__title,
  &__tabs {
    margin-bottom: to-rem(40);
  }

  &__tab-content {
    margin-bottom: to-rem(48);

    @media (min-width: 768px) {
      margin-bottom: to-rem(64);
    }
  }
}
</style>
