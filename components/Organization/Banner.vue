<template>
  <div class="organization-banner">
    <NuxtImg
      :src="bannerSrc"
      alt="Organization banner "
      class="organization-banner__bg"
      :preload="{ fetchPriority: 'high' }"
    />

    <ABreadcrumb
      :items="breadcrumbs"
      variant="secondary"
      :is-use-home="false"
      class="organization-banner__breadcrumbs-mobile"
    />

    <div class="organization-banner__topline">
      <div class="organization-banner__left">
        <div class="organization-banner__logo">
          <NuxtImg
            :src="logoSrc"
            :alt="storeApi.organizationData?.name"
            class="organization-banner__image"
            :preload="{ fetchPriority: 'high' }"
          />
        </div>
      </div>
      <div class="organization-banner__right">
        <ABreadcrumb
          :items="breadcrumbs"
          variant="secondary"
          :is-use-home="false"
          class="organization-banner__breadcrumbs"
        />
        <h1 class="organization-banner__header">{{ storeApi.organizationData?.name }}</h1>
        <AButton
          v-if="viewport.isGreaterThan('tablet')"
          size="large"
          block
          class="organization-banner__button"
          @click="openLendPopup"
          >Поступить в {{ storeIndex.path === 'vuz' ? 'вуз' : 'колледж' }}</AButton
        >
      </div>
    </div>
    <div class="organization-banner__bottomline">
      <ul v-if="digits" class="organization-banner__digits">
        <li v-for="digit in digits" :key="digit" class="organization-banner__digit">
          <div class="organization-banner__digit-value">{{ digit.value }}</div>
          <div class="organization-banner__digit-text">{{ digit.text }}</div>
        </li>
      </ul>
      <ul v-if="markers?.length" class="organization-banner__markers">
        <li v-for="market in markers" :key="market" class="organization-banner__marker">
          <IconMarker class="organization-banner__marker-icon" />
          {{ market }}
        </li>
      </ul>

      <AButton v-if="viewport.isLessOrEquals('tablet')" size="large" block @click="openLendPopup"
        >Поступить в {{ storeIndex.path === 'vuz' ? 'вуз' : 'колледж' }}</AButton
      >
    </div>
    <div
      class="organization-banner__overlay"
      :class="{ 'organization-banner__overlay--hidden': isPlaceholderBanner }"
    ></div>
  </div>
</template>

<script setup>
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useApiStore } from '~/store/api';
import IconMarker from '~/components/_icons/IconMarker.vue';

const storeApi = useApiStore();
const storeIndex = useIndexStore();
const viewport = useViewport();
const route = useRoute();

const bannerSrc = computed(() => {
  if (storeApi.organizationData?.background_card?.url) {
    return storeApi.organizationData.background_card.url;
  }

  if (viewport.isGreaterThan('desktop')) {
    return '/images/banner-default-desktop.webp';
  } else if (viewport.isGreaterThan('tablet')) {
    return '/images/banner-default-tablet.webp';
  } else {
    return '/images/banner-default-mobile.webp';
  }
});

const isPlaceholderBanner = computed(() => {
  return !storeApi.organizationData?.background_card?.url;
});

const logoSrc = computed(() => {
  return storeApi.organizationData?.logotype_card?.url || '/images/org_logo.webp';
});

// Нужно придумать как вынести эти блоки в констатнты и связать с навигацией в PageOrganization
const navitems = {
  'vuz-slug-program': {
    name: 'Программы',
    link: 'program'
  },
  'vuz-slug-ege': {
    name: 'Предметы ЕГЭ',
    link: 'ege'
  },
  'vuz-slug-spec': {
    name: 'Специальности',
    link: 'spec'
  },
  'vuz-slug-faculty': {
    name: 'Факультеты',
    link: 'faculty'
  },
  'vuz-slug-contacts': {
    name: 'Контакты',
    link: 'contacts'
  },
  'ssuz-slug-program': {
    name: 'Программы',
    link: 'program'
  },
  'ssuz-slug-spec': {
    name: 'Специальности',
    link: 'spec'
  },
  'ssuz-slug-faculty': {
    name: 'Факультеты',
    link: 'faculty'
  },
  'ssuz-slug-contacts': {
    name: 'Контакты',
    link: 'contacts'
  }
};

const breadcrumbs = computed(() => {
  const isMainOrgPage = route.name === 'ssuz-slug' || route.name === 'vuz-slug';

  return [
    {
      title: isMainOrgPage
        ? storeApi.organizationData?.short_name + ': Абитуриентам'
        : storeApi.organizationData?.short_name,
      path: isMainOrgPage
        ? ''
        : `${storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`}${storeApi.organizationData?.slug + '/'}`,
      visible: true
    },
    {
      title: navitems[route.name]?.name,
      path: Object.keys(route.query).length
        ? `${storeIndex.path === 'vuz' ? `/vuz/` : `/ssuz/`}${storeApi.organizationData?.slug + '/'}${
            navitems[route.name].link + '/'
          }`
        : '',
      visible: !isMainOrgPage
    }
  ].filter((crumb) => crumb.visible);
});

const digits = [
  {
    text: 'рублей в год',
    value: `от ${useCost(storeApi.organizationData?.organization_specialities_min_cost, true)}`,
    visible: storeApi.organizationData?.organization_specialities_min_cost
  },
  {
    text: 'платных мест',
    value: storeApi.organizationData?.organization_specialities_commercial_places_sum
      ? useCost(storeApi.organizationData?.organization_specialities_commercial_places_sum, true)
      : '-',
    visible: storeApi.organizationData?.organization_specialities_commercial_places_sum
  },
  {
    text: 'бюджет. мест',
    value: storeApi.organizationData?.organization_specialities_budget_places_sum
      ? useCost(storeApi.organizationData?.organization_specialities_budget_places_sum, true)
      : '-',
    visible: storeApi.organizationData?.organization_specialities_budget_places_sum
  }
].filter((el) => el.visible);

const markers = computed(() => {
  const result = [];

  if (storeApi.organizationData?.is_state) {
    result.push('Государственный');
  }
  if (storeApi.organizationData?.has_military && storeApi.organizationData?.type !== 'college') {
    result.push('С военной кафедрой');
  }
  if (storeApi.organizationData?.at_vuz) {
    result.push('При вузе');
  }
  if (storeApi.organizationData?.has_hostel) {
    result.push('С общежитием');
  }

  return result;
});

const openLendPopup = () => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'card_button_start');

  const orgName = storeApi.organizationData?.short_name || storeApi.organizationData?.name || '';

  storeIndex.landParams = {
    entity_type: 'Organization',
    entity_id: storeApi.organizationData?.id,
    term: `card_${orgName}`,
    utm_campaign: 'organization',
    city: storeApi.organizationData?.city?.name || undefined,
    content: storeApi.organizationData?.name,
    ymAction: 'card_button_success'
  };
  storeIndex.isOpenLendModal = true;
};
</script>

<style lang="scss" scoped>
.organization-banner {
  position: relative;
  padding: to-rem(24) to-rem(16);
  overflow: hidden;
  margin: 0 to-rem(-16) to-rem(48);

  @media (min-width: 768px) {
    border-radius: var(--border-radius-x2);
    padding: to-rem(24);
    margin: to-rem(24) 0 to-rem(32);
    margin-top: 0;
  }

  &__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__overlay {
    inset: 0;
    z-index: 1;
    position: absolute;
    background: linear-gradient(180deg, rgba(0, 0, 12, 0.6) 0%, rgba(0, 0, 12, 0.5) 50.5%, rgba(0, 0, 12, 0.6) 100%);

    &--hidden {
      background: none;
    }
  }

  &__topline {
    display: flex;

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }
  }

  &__left {
    width: to-rem(48);
    margin-right: to-rem(12);

    @media (min-width: 1024px) {
      margin-right: to-rem(24);
      width: to-rem(80);
    }
  }

  &__right {
    width: 100%;
    flex: 1;
  }

  &__logo {
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    width: to-rem(48);
    height: to-rem(48);
    border-radius: var(--border-radius-x2);
    background-color: var(--base-white);

    @media (min-width: 1024px) {
      width: to-rem(80);
      height: to-rem(80);
    }
  }

  &__image {
    max-height: to-rem(108);
    object-fit: contain;
    width: inherit;
  }

  &__breadcrumbs {
    position: relative;
    z-index: 2;
    display: none;

    margin-bottom: to-rem(24);
    width: 100%;

    @media (min-width: 768px) {
      display: block;
    }

    &-mobile {
      position: relative;
      z-index: 2;
      display: block;
      margin-bottom: to-rem(16);
      width: 100%;

      @media (min-width: 768px) {
        display: none;
      }

      &:deep(.a-breadcrumb__title) {
        color: var(--base-white);
      }
    }
  }

  &__header {
    color: var(--base-white);
    font-weight: 800;
    margin-bottom: to-rem(24);
    font-size: to-rem(24);
    line-height: to-rem(30);

    @media (min-width: 768px) {
      margin-bottom: to-rem(0);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
      font-size: to-rem(28);
      line-height: to-rem(36);
    }
  }

  &__button {
    @media (min-width: 768px) {
      max-width: to-rem(300);
    }
  }

  &__bottomline {
    display: flex;
    justify-content: space-between;
    flex-direction: column;

    @media (min-width: 768px) {
      align-items: center;
      gap: to-rem(10);
    }

    @media (min-width: 1024px) {
      flex-direction: row;
    }
  }

  &__topline,
  &__bottomline {
    z-index: 2;
    position: relative;
  }

  &__digits {
    gap: to-rem(8);
    display: flex;
    flex-direction: column;
    margin-bottom: to-rem(16);

    @media (min-width: 768px) {
      width: 100%;
      margin-bottom: to-rem(16);
      flex-direction: row;
    }

    @media (min-width: 1024px) {
      margin-bottom: 0;
      flex-direction: column;
    }
  }

  &__digit {
    gap: to-rem(8);
    display: flex;

    @media (min-width: 768px) {
      height: auto;
      align-items: flex-start;
      flex-basis: calc(100% / 3);
      flex-direction: row;
    }

    @media (min-width: 1024px) {
      gap: to-rem(8);
      padding-block: to-rem(4);
      flex-basis: auto;
      flex-direction: row;
      align-items: flex-end;
      padding-top: 0;
      padding-bottom: 0;
    }

    &-value {
      color: var(--base-yellow);
      font-weight: 700;
      font-size: to-rem(16);
      line-height: to-rem(24);
    }

    &-text {
      color: var(--base-white);
      font-weight: 500;
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__markers {
    gap: to-rem(8);
    display: flex;
    flex-direction: column;
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      width: 100%;
      flex-direction: row;
      margin-bottom: to-rem(24);
      gap: to-rem(10);
      justify-content: end;
    }

    @media (min-width: 1024px) {
      margin-bottom: 0;
    }
  }

  &__marker {
    gap: to-rem(10);
    display: flex;
    align-items: center;
    color: var(--base-white);
    font-weight: 500;
    font-size: to-rem(14);
    line-height: to-rem(22);
    border-radius: var(--border-radius-x2);
    padding: to-rem(8);
    background-color: rgba(255, 255, 255, 0.13);
    white-space: nowrap;

    @media (min-width: 768px) {
      align-items: flex-start;
      flex-direction: column;
      border-radius: var(--border-radius-x4);
      gap: to-rem(10);
      flex-basis: calc(100% / 3);
      padding: to-rem(12) to-rem(16);
    }

    &-icon {
      width: to-rem(40);
      height: to-rem(26);

      @media (min-width: 768px) {
        width: to-rem(43);
        height: to-rem(32);
        margin-bottom: to-rem(10);
      }
    }
  }

  &__picture {
    z-index: 0;
    position: absolute;
    inset: 0;
  }
}
</style>
