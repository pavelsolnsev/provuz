<template>
  <div class="ege-filter">
    <div class="ege-filter__title">Предметы ЕГЭ</div>
    <ul v-if="data?.length" class="ege-filter__items">
      <li v-for="item in data" :key="item.slug">
        <ACheckbox
          v-model="filterData[item.slug].active"
          :label-text="item.name"
          :disabled="item.slug === 'rus' || filterData[item.slug].disabled || zeroFilter.includes(item.id)"
          :checked="item.slug === 'rus' || filterData[item.slug].disabled"
          with-links
          :with-links-name="item.slug"
          :with-links-params="routePath"
          :with-links-order="EGE_ORDER_ATTRIBUTES"
          class="ege-filter__checkbox"
          @change="handleChange(item)"
        />
      </li>
    </ul>
  </div>
</template>

<script setup>
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import { DEFAULT_EGE_SLUG, EGE_ORDER_ATTRIBUTES } from '~/shared/constants';

const emit = defineEmits(['change']);
const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  zeroFilter: {
    type: Array,
    default: () => []
  }
});
const route = useRoute();
const router = useRouter();

const routePath = computed(() => {
  let result = {};

  for (let key in route.query) {
    if (route.query[key] === 'true') {
      result[key] = 'y';
    } else {
      result[key] = route.query[key];
    }
  }

  return result;
});

const maxCounter = computed(() => Object.keys(route.query).filter((i) => i !== 'page').length);

const filterData = computed(() =>
  props.data.reduce((acc, cur) => {
    const slug = cur.slug;
    if (cur.slug === DEFAULT_EGE_SLUG) {
      acc[slug] = {
        active: true,
        disabled: true
      };
    } else {
      acc[slug] = {
        active: !!route.query[slug],
        disabled: maxCounter.value >= 3 && !Object.keys(route.query).includes(slug)
      };
    }

    return acc;
  }, {})
);

const handleChange = async (item) => {
  if (item.slug !== DEFAULT_EGE_SLUG) {
    await router.replace({
      query: {
        ...useSortParams(EGE_ORDER_ATTRIBUTES, route.query),
        [item.slug]: filterData.value[item.slug].active ? 'y' : undefined
      }
    });

    emit('change', item);
  }
};
</script>

<style lang="scss">
.ege-filter {
  border-radius: var(--border-radius-x2);
  padding: to-rem(16);
  border: none;
  background-color: var(--base-white);

  @media (min-width: 768px) {
    border: to-rem(1) solid var(--base-gray-20);
  }

  &__title {
    font-weight: 700;
    margin-bottom: to-rem(24);
    font-size: to-rem(20);
    line-height: to-rem(26);

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
      margin-bottom: to-rem(12);
    }
  }

  &__items {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: 0;
      gap: to-rem(8);
    }
  }

  &__checkbox {
    width: 100%;
  }
}
</style>
