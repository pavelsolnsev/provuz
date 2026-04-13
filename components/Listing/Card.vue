<template>
  <div class="listing-card">
    <div class="listing-card__info">
      <div class="listing-card__topline">
        <div v-if="data?.logotype_card?.url" class="listing-card__picture">
          <picture class="listing-card__logo">
            <source :srcset="data?.logotype_card?.url" type="image/webp" />
            <NuxtImg :src="data?.logotype_card?.url" :alt="data?.name" loading="lazy" class="listing-card__logo-image"
          /></picture>
        </div>
        <div class="listing-card__title">
          <template v-if="data?.type === 'faculty'">
            <NuxtLink :to="`/${storeIndex.path === 'vuz' ? 'vuz' : 'ssuz'}/${data?.parent_slug}/faculty/${data?.slug}/`"
              ><ATitle tag="h2">{{ data?.short_name }}</ATitle></NuxtLink
            >
          </template>
          <template v-else>
            <NuxtLink :to="`/${data?.type === 'university' ? 'vuz' : 'ssuz'}/${data?.slug}/`">
              <ATitle tag="h2">{{ data?.short_name }}</ATitle>
            </NuxtLink>
          </template>
        </div>
      </div>
      <div class="listing-card__description">
        <template v-if="data?.type === 'faculty'">{{ data?.name }} {{ data?.parent.short_name }}</template>
        <template v-else>{{ data?.name }}</template>
      </div>

      <div v-if="false" class="listing-card__rating-wrapper">
        <ListingRating v-if="false" :quantity="4.3" />
        <button v-if="false" class="listing-card__like" type="button">
          <IconLike :active="data.isLikeActive" />
        </button>
      </div>
      <ul class="listing-card__points">
        <li class="listing-card__point">
          <span class="listing-card__point-title"
            >Бюджет {{ data?.type === 'university' ? 'мин. ' + (!isHideEge ? ' ЕГЭ' : '') : 'ср. атт.' }}:</span
          >
          <span class="listing-card__point-value">
            {{ data?.budget_min_score ? `от ${data?.budget_min_score}` : '-' }}
          </span>
        </li>
        <li class="listing-card__point">
          <span class="listing-card__point-title"
            >Платно {{ data?.type === 'university' ? 'мин. ' + (!isHideEge ? ' ЕГЭ' : '') : 'ср. атт.' }}:</span
          >
          <span class="listing-card__point-value">
            {{ data?.commercial_min_score ? `от ${data?.commercial_min_score}` : '-' }}
          </span>
        </li>
        <li class="listing-card__point">
          <span class="listing-card__point-title">Стоимость / год:</span>
          <span class="listing-card__point-value">
            {{
              useCost(data?.organization_specialities_min_cost)
                ? `от ${useCost(data?.organization_specialities_min_cost)}`
                : '-'
            }}</span
          >
        </li>
      </ul>
    </div>
    <div class="listing-card__services">
      <div class="listing-card__actions">
        <AButton
          class="listing-card__button listing-card__button--apply"
          label="Подробнее"
          variant="n-outline"
          block
          @click="openMore"
        />

        <AButton
          class="listing-card__button listing-card__button--apply"
          label="Поступить"
          variant="n-primary"
          block
          @click="openModalLead"
        />
      </div>

      <div class="listing-card__triggers">
        <template v-if="data?.type === 'faculty'">
          <template v-if="data?.faculty_specialities_count">
            <NuxtLink :to="facultyLink" class="listing-card__link">Программы</NuxtLink>&nbsp;
            <span class="listing-card__count">({{ data?.faculty_specialities_count }})</span>
          </template>
        </template>
        <template v-else>
          <template v-if="data?.organization_specialities_count">
            <NuxtLink :to="programsLink" class="listing-card__link">Программы</NuxtLink>&nbsp;
            <span class="listing-card__count">({{ data?.organization_specialities_count }})</span>
          </template>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useFilterStore } from '~/store/filter';
import { useIndexStore } from '~/store/index';
import { FILTER_ORDER_ATTRIBUTES } from '@/shared/constants';
import IconLike from '~/components/_icons/IconLike.vue';

const storeIndex = useIndexStore();
const storeFilter = useFilterStore();

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {};
    }
  },
  isEge: {
    type: Boolean,
    default: false
  }
});

const route = useRoute();

const routePath = computed(() => {
  let result = {};
  const excludeParams = ['state', 'mil', 'host', 'atvuz'];

  for (let key in route.query) {
    if (!excludeParams.includes(key)) {
      if (route.query[key] === 'true') {
        result[key] = 'y';
      } else {
        result[key] = route.query[key];
      }
    }
  }

  return useConvertedToQueryParams(useSortParams(FILTER_ORDER_ATTRIBUTES, result));
});

const isHideEge = computed(() => route.path.startsWith('/vuz') && route.query.level);

const currentQueryByString = computed(() => {
  const query = { ...route.query };
  delete query.page;
  const queryString = new URLSearchParams(query).toString();
  return queryString ? `?${queryString}` : '';
});

const programsLink = computed(
  () =>
    `/${props.data?.type === 'university' ? 'vuz' : 'ssuz'}/${props.data?.slug}/${props.isEge ? 'ege' : 'program'}/${
      query.value ? routePath.value : ''
    }${props.isEge ? currentQueryByString.value : ''}`
);

const facultyLink = computed(
  () =>
    `/${storeIndex.path === 'vuz' ? 'vuz' : 'ssuz'}/${props.data?.parent_slug}/faculty/${props.data?.slug}/${
      props.isEge ? 'ege' : 'program'
    }/${query.value ? routePath.value : ''}${props.isEge ? currentQueryByString.value : ''}`
);

// Исключаем из ссылки параметры из блока "Дополнительно"
const EXCLUDED_FIELDS = ['state', 'host', 'mil', 'atvuz'];
const filteredQuery = computed(() =>
  Object.fromEntries(Object.entries(storeFilter.currentQuery).filter((e) => !EXCLUDED_FIELDS.includes(e[0])))
);

const query = computed(() => (storeFilter.hasQuery ? useConvertedToQuery(filteredQuery.value) : ''));

const landEntityId = computed(() => {
  if (props.data?.has_lead_email_to) {
    return props.data?.type === 'faculty' ? props.data?.parent_id : props.data?.id;
  }
  return props.data?.id;
});

const landContent = computed(() => {
  const orgName = props.data?.name || props.data?.short_name || '';

  if (props.isEge) {
    return `Программа: ${storeIndex.city?.name || storeIndex.subject?.name || 'Россия'}: ${orgName}`;
  }

  if (props.data?.type === 'faculty') {
    return `Факультет: ${orgName} ${props.data.parent?.short_name || ''}`;
  }

  const prefix = props.data?.type === 'university' ? 'Вуз: ' : 'Колледж: ';
  return `${prefix}${orgName}`;
});

const openModalLead = () => {
  if (props.isEge) {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'list_ege_button_start');
  } else {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'list_button_start');
  }

  const orgName = props.data?.short_name || props.data?.name || '';

  storeIndex.landParams = {
    entity_type: 'Organization',
    entity_id: landEntityId.value,
    term: `card_${orgName}`,
    utm_campaign: props.isEge ? 'ege' : 'listing',
    ymAction: props.isEge ? 'list_ege_button_success' : 'list_button_success',
    content: landContent.value
  };
  storeIndex.isOpenLendModal = true;
};

const openMore = async () => {
  await navigateTo(
    props.data?.type === 'faculty'
      ? `/${storeIndex.path === 'vuz' ? 'vuz' : 'ssuz'}/${props.data?.parent_slug}/faculty/${props.data?.slug}/`
      : `/${props.data?.type === 'university' ? 'vuz' : 'ssuz'}/${props.data?.slug}/`
  );
};
</script>

<style lang="scss" scoped>
.listing-card {
  background-color: var(--base-white);
  gap: to-rem(24);
  display: flex;
  flex-direction: column;
  padding: to-rem(16);
  border: to-rem(1) solid var(--base-gray-20);
  border-radius: var(--border-radius-x2);
  box-shadow: 0 0 24px 0 rgba(207, 207, 207, 0.25);

  @media (min-width: 768px) {
    flex-direction: row;
    gap: to-rem(32);
  }

  &__info {
    flex: 1;
  }

  &__topline {
    gap: to-rem(16);
    display: flex;
    align-items: center;
    margin-bottom: to-rem(16);
  }

  &__picture {
    width: to-rem(48);
    height: to-rem(48);
  }

  &__logo {
    display: block;
    width: to-rem(48);
    height: to-rem(48);

    &-image {
      width: 100%;
      height: 100%;
    }
  }

  &__title {
    font-weight: bold;
    font-size: to-rem(18);
    line-height: 137%;
  }

  &__description {
    font-size: to-rem(14);
    margin-bottom: to-rem(24);
  }

  &__points {
    display: flex;
    flex-wrap: wrap;
    gap: to-rem(16);
    font-size: to-rem(14);

    @media (min-width: 768px) {
      justify-content: space-between;
    }

    @media (min-width: 1024px) {
      font-size: to-rem(16);
    }
  }

  &__point {
    font-size: to-rem(14);
    flex-basis: calc(100% / 2 - 16px);

    @media (min-width: 768px) {
      flex: 1;
    }

    &-title {
      color: var(--base-gray-80);
      display: block;
      margin-bottom: to-rem(4);
    }

    &-value {
      font-size: to-rem(16);
      color: var(--base-black);
      font-weight: 700;
    }
  }

  &__services {
    display: flex;
    flex-direction: column;

    @media (min-width: 768px) {
      width: to-rem(171);
    }
  }

  &__button {
    flex: 1;

    &--apply {
      @media (min-width: 768px) {
        margin-bottom: to-rem(8);
      }
    }
  }

  &__actions {
    align-items: center;
    gap: to-rem(8);
    display: flex;
    flex-direction: row;
    margin-bottom: to-rem(20);

    @media (min-width: 768px) {
      display: block;
      flex-direction: column;
      margin-bottom: to-rem(0);
    }
  }

  &__triggers {
    margin-top: auto;
  }

  &__link {
    font-size: to-rem(14);
    line-height: 167%;
    color: var(--base-black);
    text-decoration: underline dashed;
    text-underline-offset: 3px;
  }

  &__count {
    font-size: to-rem(14);
    line-height: 167%;
    color: var(--base-black);
    text-decoration: dashed;
  }
}
</style>
