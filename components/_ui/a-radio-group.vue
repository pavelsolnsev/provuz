<template>
  <div v-if="localOptions?.length" class="a-radio-group" :class="classes">
    <div class="a-radio-group__container">
      <ARadio
        v-for="option in localOptions"
        :key="option.id"
        :label="option.name"
        :value="option"
        :model-value="modelValue"
        :name="name"
        :variant="variant"
        :trigger-position="triggerPosition"
        :disabled="option.disabled || disabled"
        :item-id="itemId"
        :with-links="withLinks"
        :with-links-name="withLinksName"
        :with-links-params="withLinksParams"
        :with-links-order="withLinksOrder"
        class="a-radio-group__item"
        @update:model-value="$emit('update:modelValue', option)"
      />
    </div>
    <div v-if="toggler && moreCount > 3" class="a-radio-group__toggle" @click="toggled = !toggled">
      {{ toggleLabel }} <IconTogglerArrow class="a-radio-group__arrow" :class="{ toggled: toggled }" />
    </div>
  </div>
</template>

<script setup>
import ARadio from '~/components/_ui/a-radio.vue';
import IconTogglerArrow from '~/components/_icons/IconTogglerArrow.vue';

defineEmits(['update:modelValue']);

const props = defineProps({
  options: {
    type: Array,
    required: true
  },

  modelValue: {
    type: [String, Number, Object, null],
    required: true
  },

  withLinks: {
    type: Boolean,
    default: false
  },

  withLinksName: {
    type: String,
    default: '',
    required: false
  },

  withLinksParams: {
    type: Object,
    default: () => {
      return {};
    },
    required: false
  },

  withLinksOrder: {
    type: Array,
    default: () => {
      return [];
    },
    required: false
  },

  name: {
    type: String,
    required: true
  },

  triggerPosition: {
    type: String,
    validator(value) {
      return ['left', 'right'].indexOf(value) !== -1;
    },
    default: 'right'
  },

  block: {
    type: Boolean,
    default: false
  },

  variant: {
    type: String,
    validator(value) {
      return ['primary'].indexOf(value) !== -1;
    },
    default: 'primary'
  },

  optionsExcluded: {
    type: Array,
    default: () => {
      return [];
    }
  },

  isHideExcludedOptions: {
    type: Boolean,
    default: false
  },

  toggler: {
    type: Boolean,
    default: false
  },

  togglerText: {
    type: String,
    default: ''
  },

  itemId: {
    type: String,
    default: 'slug'
  },

  disabled: {
    type: Boolean,
    default: false
  }
});

const toggled = ref(false);
const moreCount = computed(() => localOptions.value.length - 3);
const toggleLabel = computed(() =>
  toggled.value
    ? 'Свернуть'
    : props.togglerText
    ? `Показать еще ${moreCount.value} ${props.togglerText}`
    : `Показать еще ${moreCount.value}`
);

const localOptions = computed(() => {
  return !props.isHideExcludedOptions
    ? props.options.map((i) => {
        return {
          ...i,
          disabled: props.optionsExcluded.includes(i[props.itemId])
        };
      })
    : props.options.filter((i) => !props.optionsExcluded.includes(i[props.itemId]));
});

const classes = computed(() => ({
  block: props.block,
  toggler: props.toggler,
  active: toggled.value
}));
</script>

<style lang="scss" scoped>
.a-radio-group {
  overflow: hidden;

  &__container {
    padding-right: to-rem(8);
  }

  &__item {
    display: block;
    width: 100%;
    margin-bottom: to-rem(8);

    &:last-child {
      margin-right: 0;
      margin-bottom: 0;
    }
  }

  &__toggle {
    cursor: pointer;
    color: var(--base-gray-80);
    font-size: to-rem(12);
    display: flex;
    align-items: center;
  }

  &__arrow {
    margin-left: to-rem(8);
    transform: rotate(180deg);

    &.toggled {
      transform: rotate(0deg);
    }
  }

  &.toggler & {
    &__container {
      @include block-scroll;
      overflow-y: auto;
      max-height: to-rem(142);
      margin-bottom: to-rem(8);
    }
  }

  &.toggler.active & {
    &__container {
      max-height: to-rem(360);
    }
  }

  &.block & {
    &__item {
      @media (min-width: 768px) {
        display: block;
        margin-right: 0;
        margin-bottom: 0;
      }
    }
  }
}
</style>
