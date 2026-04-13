<template>
  <div v-if="total > 1" class="a-pagination">
    <ul class="a-pagination__list">
      <li class="a-pagination__item">
        <template v-if="currentPage > 1">
          <NuxtLink
            class="a-pagination__link"
            title="Предыдущая страница"
            :prefetch="false"
            :to="!hideUrlChange ? computedPath(parseInt(currentPage, 10) - 1) : null"
            :tabindex="parseInt(currentPage, 10) === 1 ? -1 : null"
            @click="choosePage(parseInt(currentPage, 10) - 1)"
          >
            <IconArrow color="var(--icon-color)" />
          </NuxtLink>
        </template>
        <template v-else>
          <span
            class="a-pagination__link"
            title="Предыдущая страница"
            :class="{ 'a-pagination__link--disabled': parseInt(currentPage, 10) === 1 }"
          >
            <IconArrow color="var(--icon-color)" />
          </span>
        </template>
      </li>
      <li v-for="(item, index) in range" :key="index" class="a-pagination__item">
        <template v-if="item === ellipsis">
          <span
            class="a-pagination__link a-pagination__link-numbers"
            :class="{
              'a-pagination__link--current': item === currentPage,
              'a-pagination__link--disabled': item === '...'
            }"
          >
            {{ item }}
          </span>
        </template>
        <template v-else>
          <NuxtLink
            class="a-pagination__link a-pagination__link-numbers"
            :to="!hideUrlChange ? computedPath(item) : null"
            :prefetch="false"
            :class="{
              'a-pagination__link--current': item === currentPage
            }"
            @click.stop.prevent="choosePage(item)"
            >{{ item }}</NuxtLink
          >
        </template>
      </li>
      <li class="a-pagination__item">
        <template v-if="parseInt(currentPage, 10) < total">
          <NuxtLink
            class="a-pagination__link"
            title="Следующая страница"
            :to="!hideUrlChange ? computedPath(parseInt(currentPage, 10) + 1) : null"
            :tabindex="parseInt(currentPage, 10) === total ? -1 : null"
            :prefetch="false"
            @click="choosePage(parseInt(currentPage, 10) + 1)"
          >
            <IconArrow color="var(--icon-color)" class="a-pagination__rotate" />
          </NuxtLink>
        </template>
        <template v-else>
          <span
            class="a-pagination__link"
            title="Следующая страница"
            :class="{ 'a-pagination__link--disabled': parseInt(currentPage, 10) === total }"
          >
            <IconArrow color="var(--icon-color)" class="a-pagination__rotate"
          /></span>
        </template>
      </li>
    </ul>
  </div>
</template>

<script setup>
import IconArrow from '~/components/_icons/IconArrow.vue';
import { FILTER_ORDER_ATTRIBUTES } from '@/shared/constants';

const props = defineProps({
  total: {
    type: [Number, String],
    default: 1,
    validator: (val) => val % 1 === 0
  },
  totalVisible: {
    type: [Number, String],
    default: 5
  },
  ellipsis: {
    type: String,
    default: '...'
  },
  page: {
    type: [Number, String],
    default: 1
  },
  start: {
    type: [Number, String],
    default: 1
  },
  hideUrlChange: {
    type: Boolean,
    default: false
  },
  sorted: {
    type: Boolean,
    default: false
  }
});

const route = useRoute();
const emit = defineEmits(['change']);
const currentPage = ref(parseInt(props.page, 10) || 1);

const computedPath = (page) => {
  const params = props.sorted
    ? { ...useSortParams(FILTER_ORDER_ATTRIBUTES, route.query), page }
    : { ...route.query, page };

  if (page === 1) {
    delete params.page;
  }

  let result = {};

  for (let key in params) {
    if (params[key] === 'true') {
      result[key] = 'y';
    } else {
      result[key] = params[key];
    }
  }

  return props.sorted
    ? route.path + `?${useConvertedToQuery(result)}`
    : route.path + `?${new URLSearchParams(params).toString()}`;
};

watch(
  () => props.page,
  (newValue) => {
    currentPage.value = parseInt(newValue, 10);
  },
  { immediate: true }
);

const total = computed(() => parseInt(props.total, 10));
const start = computed(() => parseInt(props.start, 10));

const totalVisible = computed(() => {
  if (props.totalVisible != null) return parseInt(props.totalVisible, 10);
});

const range = computed(() => {
  if (totalVisible.value <= 0) return [];
  else if (totalVisible.value === 1) return [currentPage.value];

  if (total.value <= totalVisible.value) {
    return useCreateRange(total.value, start.value);
  }

  const even = totalVisible.value % 2 === 0;
  const middle = even ? totalVisible.value / 2 : Math.floor(totalVisible.value / 2);
  const left = even ? middle : middle + 1;
  const right = total.value - middle;

  if (left - currentPage.value >= 0) {
    return [...useCreateRange(props.totalVisible, 1), props.ellipsis, props.total - 1, props.total];
  } else if (currentPage.value - right >= (even ? 1 : 0)) {
    const rangeLength = totalVisible.value - 1;
    const rangeStart = total.value - rangeLength + start.value;
    return [start.value, props.ellipsis, ...useCreateRange(rangeLength, rangeStart)];
  } else {
    const rangeLength = Math.max(1, totalVisible.value - 1);
    const rangeStart =
      rangeLength === 1 ? currentPage.value : currentPage.value - Math.ceil(rangeLength / 2) + start.value;

    return [1, props.ellipsis, ...useCreateRange(rangeLength, rangeStart), props.ellipsis, props.total];
  }
});

const choosePage = (item) => {
  if (item !== '...') {
    currentPage.value = item;
    emit('change', item);
  }
};
</script>

<style lang="scss" scoped>
.a-pagination {
  --background-color: var(--base-yellow);
  --border-color: var(--base-yellow);

  display: inline-block;

  &__list {
    display: flex;
    align-items: center;
  }

  &__item {
    margin-right: to-rem(4);

    @media (min-width: 768px) {
      margin-right: to-rem(12);
    }

    &:last-child {
      margin-right: 0;
    }
  }

  &__link {
    display: flex;
    justify-content: center;
    align-items: center;
    width: to-rem(40);
    height: to-rem(40);
    color: var(--base-gray-80);
    border: to-rem(1) solid var(--base-gray-40);
    border-radius: var(--border-radius-x3);
    font-size: to-rem(16);
    font-weight: 600;
    cursor: pointer;
    transition: all 0.4s ease;
    --icon-color: var(--base-gray-40);

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: var(--color-text-primary);
        background-color: var(--background-color);
        border-color: var(--border-color);
        --icon-color: var(--color-text-primary);
      }
    }

    &-numbers {
      @media (max-width: 768px) {
        width: to-rem(32);
        height: to-rem(32);
      }
    }

    &--current {
      color: var(--color-text-primary);
      background-color: var(--background-color);
      border-color: var(--border-color);
    }

    &--disabled {
      border: to-rem(1) solid var(--base-gray-20);
      pointer-events: none;
      --icon-color: var(--base-gray-20);
    }
  }

  &__rotate {
    transform: rotate(180deg);
  }
}
</style>
