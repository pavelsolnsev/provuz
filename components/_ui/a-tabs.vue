<template>
  <client-only>
    <div
      v-if="items?.length"
      class="tabs"
      :class="{ 'tabs--equal-width': variant === 'equal-width' }"
      :style="containerStyle"
    >
      <swiper-container ref="containerRef" :class="props.class" class="tabs__container" v-bind="swiperSettings">
        <swiper-slide v-for="item in items" :key="item">
          <button
            class="tabs__item"
            :class="{ 'tabs__item--active': item.slug === modelValue }"
            @click="emit('update:modelValue', item.slug)"
          >
            {{ item.name }}
          </button>
        </swiper-slide>
      </swiper-container>
    </div>
  </client-only>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    required: true,
    default: () => {
      return [];
    }
  },
  class: {
    type: [String, Object],
    default: null
  },
  modelValue: {
    type: [String, Number, Object],
    default: () => {
      return {};
    }
  },
  variant: {
    type: String,
    validator(value) {
      return ['default', 'equal-width'].indexOf(value) !== -1;
    },
    default: 'default'
  },
  maxWidth: {
    type: String,
    default: null
  }
});

const emit = defineEmits(['update:modelValue']);

const containerStyle = computed(() => {
  if (props.maxWidth) {
    return {
      maxWidth: props.maxWidth
    };
  }
  return {};
});

const swiperSettings = computed(() => {
  const baseSettings = {
    slidesPerView: 'auto',
    spaceBetween: 8,
    freeMode: true,
    cssMode: true,
    injectStyles: [
      `.swiper {
        overflow: visible;
      }
      ${props.injectStyles}`
    ]
  };

  if (props.variant === 'equal-width') {
    return {
      ...baseSettings,
      slidesPerView: props.items.length,
      spaceBetween: 0,
      freeMode: false,
      cssMode: false
    };
  }

  return baseSettings;
});
</script>

<style lang="scss">
.tabs {
  display: flex;
  margin-inline: to-rem(-16);
  padding-inline: to-rem(16);

  &__container {
    overflow: hidden;
    display: inline-flex;
    gap: to-rem(6);
    padding-block: to-rem(6);
    border-radius: var(--border-radius-x8);
    background-color: var(--base-white);
    border: to-rem(1) solid var(--base-gray-20);

    &::-webkit-scrollbar {
      display: none;
    }
  }

  swiper-slide {
    width: fit-content;

    &:first-child {
      margin-left: to-rem(6);
    }
    &:last-child {
      margin-right: to-rem(6);
    }
  }

  &__item {
    width: -moz-available;
    width: -webkit-fill-available;
    font-weight: 600;
    font-size: 14px;
    line-height: 157%;
    text-align: center;
    color: var(--base-black);
    border-radius: var(--border-radius-x8);
    padding: to-rem(9) to-rem(24);
    background-color: var(--base-gray-20);
    border: to-rem(1) solid var(--base-gray-20);
    margin-right: 0;
    cursor: pointer;

    @media (min-width: 1024px) {
      padding: to-rem(13) to-rem(24);
    }

    &--active {
      color: var(--base-white);
      border: to-rem(1) solid var(--base-black);
      background-color: var(--base-black);
    }
  }

  // Вариант с равной шириной кнопок
  &--equal-width {
    margin-inline: 0;
    padding-inline: 0;

    .tabs__container {
      width: 100%;
      display: flex;
      padding: to-rem(5);
      border: to-rem(1) solid var(--base-gray-20);
      background-color: var(--base-white);
      border-radius: var(--border-radius-x10);
      gap: 0;
    }

    swiper-slide {
      flex: 1 1 0 !important;
      width: calc(50% - to-rem(2)) !important;
      min-width: 0 !important;
      max-width: none !important;
      box-sizing: border-box;

      &:first-child,
      &:last-child {
        margin: 0;
      }
    }

    .tabs__item {
      width: 100%;
      height: to-rem(48);
      font-size: to-rem(14);
      line-height: to-rem(20);
      border-radius: var(--border-radius-x10);
      padding: to-rem(14) to-rem(24);
      background-color: transparent;
      border: none;
      color: var(--base-black);
      transition: all 0.2s ease;
      box-sizing: border-box;

      &--active {
        background-color: var(--base-black);
        border: none;
        color: var(--base-white);

        &:hover {
          background-color: var(--base-black-light);
        }
      }
    }
  }
}
</style>
