<template>
  <div ref="target" class="a-select" :class="classes" :style="`${width ? 'width:' + width : ''}`" v-bind="$attrs">
    <div
      class="a-select__input"
      aria-haspopup="listbox"
      :aria-expanded="options && isOpen"
      :class="{ open: isOpen, checked: isChecked, disabled: isDisabled }"
      :tabindex="disabled ? -1 : 0"
      @click="onClickASelectInput"
      @keydown.enter.space.prevent="onClickASelectInput"
    >
      <IconChevronDown class="a-select__input-icon" :class="isOpen && 'open'" />

      <div class="a-select__placeholder">
        {{ named }}
      </div>
    </div>
    <div class="a-select__list" :class="{ 'open': isOpen, 'visually-hidden': !(options && isOpen) }">
      <div class="a-select__list-container">
        <div v-if="withSearch" class="a-select__list-search">
          <AInput
            v-model="search"
            variant="noborder"
            :placeholder="searchPlaceholder"
            class="a-select__search-input"
            @input="handleInputSearch"
          />
        </div>
        <ul
          ref="listOptions"
          role="listbox"
          itemscope
          itemtype="https://schema.org/ItemList"
          @keyup.down.prevent="selectNextOption"
        >
          <ASelectItem
            v-for="(option, index) in filteredOptions"
            :key="index"
            :index="index"
            :option="option"
            :with-links="withLinks"
            :with-links-name="withLinksName"
            :with-links-params="withLinksParams"
            :with-links-order="withLinksOrder"
            :aria-selected="selectedValue === option"
            class="a-select__list-option"
            :class="{ 'a-select__list-option_checked': selectedValue === option }"
            itemprop="itemListElement"
            itemscope
            itemtype="https://schema.org/ListItem"
            @click="onClickOption(option)"
          />
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import AInput from '~/components/_ui/a-input.vue';
import ASelectItem from '~/components/_ui/a-select-item.vue';
import IconChevronDown from '~/components/_icons/IconChevronDown.vue';
import { useBreakpoints, onClickOutside } from '@vueuse/core';

const breakpoints = useBreakpoints({
  mobile: -1,
  tablet: 768,
  laptop: 1024,
  desktop: 1440
});

const props = defineProps({
  modelValue: {
    type: [String, Object],
    default: null
  },
  placeholder: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  },
  type: {
    type: String,
    default: ''
  },
  itemValue: {
    type: String,
    default: ''
  },
  itemText: {
    type: String,
    default: ''
  },
  withSearch: {
    type: Boolean,
    default: false
  },
  searchPlaceholder: {
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: '',
    required: false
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
  size: {
    type: String,
    validator(value) {
      return ['large', 'medium', 'small'].indexOf(value) !== -1;
    },
    default: 'medium'
  },

  disabled: {
    type: Boolean,
    default: false
  },

  optionsExcluded: {
    type: Array,
    default: () => []
  },

  optionsExcludedField: {
    type: String,
    default: 'id'
  },

  useServerSearch: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:modelValue', 'change', 'search']);

const search = ref('');
const isMobile = ref('');
const isUseItemParams = props.itemValue && props.itemText;

nextTick(() => (isMobile.value = breakpoints.between('mobile', 'tablet')));

const selectedValue = computed({
  get() {
    return props.modelValue && props.modelValue !== 'Все' ? props.modelValue : props.placeholder;
  },
  set(val) {
    const value = isUseItemParams ? val[props.itemValue] : val;
    emit('update:modelValue', value);
    emit('change', value);
  }
});

const isOpen = ref(false);
const isChecked = ref(false);
const isDisabled = ref(false);

let itemRefs = ref([]);

onBeforeUpdate(() => {
  itemRefs.value = [];
});

const handleInputSearch = useDebounce(() => {
  if (props.useServerSearch) {
    emit('search', search.value);
  }
}, 1000);

const target = ref(null);

onClickOutside(target, (event) => onClickOutsideASelectInput());

function onClickASelectInput(event) {
  isOpen.value = !isOpen.value;
}

function onClickOption(value) {
  isChecked.value = true;
  selectedValue.value = value;
  isOpen.value = false;
}

function onClickOutsideASelectInput() {
  isOpen.value = false;
}

const listOptions = ref();

const selectNextOption = () => {
  // eslint-disable-next-line
};

const excludeFields = computed(() => {
  return props.optionsExcluded.length
    ? props.options.filter((option) =>
        typeof option[props.optionsExcludedField] === 'boolean' || 'string'
          ? !props.optionsExcluded.includes(option[props.optionsExcludedField])
          : !props.optionsExcluded.includes(parseInt(option[props.optionsExcludedField], 10))
      )
    : props.options;
});

const filteredOptions = computed(() => {
  if (props.useServerSearch) {
    return excludeFields.value;
  }

  return search.value.length > 2
    ? excludeFields.value.filter((option) =>
        option[props.itemText].trim().toLowerCase().includes(search.value.trim().toLowerCase())
      )
    : excludeFields.value;
});

watch(
  () => excludeFields,
  (newValue) => {
    if (newValue.value && !newValue.value.length) {
      isDisabled.value = true;
    } else {
      isDisabled.value = false;
    }
  },
  { immediate: true, deep: true }
);

const hasDotSeparator = computed(() => !!props.itemText.includes('.'));

const named = computed(() => {
  if (!props.itemText.length) {
    return props.modelValue?.name || props.modelValue;
  }

  if (hasDotSeparator.value) {
    return useConvertedText(props.modelValue, props.itemText);
  }

  if (props.modelValue === null) {
    return props.placeholder;
  }

  if (typeof props.modelValue === 'string' && props.modelValue !== null && isUseItemParams) {
    const findItem = props.options.find((el) => el[props.itemValue] === props.modelValue);

    if (findItem) {
      return findItem[props.itemText];
    }
  }

  return props.modelValue[props.itemText];
});

const classes = computed(() => ({
  [`s-${props.size}`]: true,
  disabled: props.disabled
}));
</script>

<script>
export default {
  inheritAttrs: false
};
</script>

<style lang="scss" scoped>
.a-select {
  --color-text: var(--base-black);
  --color-text-option: var(--base-gray-80);
  --color-bg: var(--base-gray-10);
  --color-bg-option-active: var(--base-gray-20);
  --color-border: var(--base-gray-20);

  position: relative;
  display: block;

  &__placeholder {
    overflow: hidden;
  }

  &__search-input {
    width: 100%;

    // stylelint-disable-next-line
    &.a-input.s-medium .a-input__container {
      height: to-rem(36);
      padding-left: to-rem(16);
      border-radius: 0;
    }
  }

  &__input {
    resize: none;
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 100%;
    padding: 0 to-rem(38) 0 to-rem(16);
    color: var(--color-text);
    background-color: var(--color-bg);
    border: to-rem(1) solid var(--color-border);
    border-radius: var(--border-radius-x2);
    font-size: to-rem(12);
    font-weight: 500;
    cursor: pointer;
    appearance: none;
    transition: all 0.25s ease-in-out;

    &-icon {
      position: absolute;
      top: to-rem(9);
      right: to-rem(16);
      width: to-rem(20);
      height: to-rem(20);
      transition: all 0.2s;
      transform: rotate(0deg);

      &.open {
        transform: rotate(-180deg);
      }
    }

    &:hover {
      background-color: var(--base-gray-20);
    }

    &.open {
      // stylelint-disable-next-line
      border-bottom-color: transparent !important;
      // stylelint-disable-next-line
      border-bottom-right-radius: 0 !important;
      // stylelint-disable-next-line
      border-bottom-left-radius: 0 !important;
    }

    &.disabled {
      color: var(--base-gray-40);
      background-color: var(--base-gray-10);
      border: to-rem(1) solid var(--base-gray-10);
      pointer-events: none;

      &::before {
        opacity: 0.3;
      }
    }

    &.checked {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    &:focus-visible {
      outline-color: #0a224f;
    }

    input {
      display: none;
      width: 100%;
      border: none;
      outline: none;

      &:focus {
        outline: none;
      }
    }

    &.other input {
      display: block;
      outline: none;
    }
  }

  &__list {
    position: absolute;
    z-index: 99998;
    overflow: hidden;
    width: 100%;
    border-bottom-right-radius: to-rem(8);
    border-bottom-left-radius: to-rem(8);
    transform: translateY(0);

    &-container {
      overflow-y: scroll;
      max-height: to-rem(280);

      @include block-scroll;
    }

    &-option {
      position: relative;
      display: flex;
      flex: 1;
      align-items: center;
      width: 100%;
      color: var(--color-text-option);
      font-size: to-rem(12);
      font-weight: 500;
      line-height: to-rem(16);
      text-align: left;
      cursor: pointer;
      transition: 0.2s;

      &:hover {
        color: var(--color-text);
        background-color: var(--color-bg-option-active);
      }

      &_checked {
        color: var(--color-text);
        background-color: var(--color-bg-option-active);
      }

      &:focus-visible {
        color: var(--color-text);
        background-color: var(--color-bg-option-active);
        outline: none;
      }
    }
  }

  &__input.open ~ &__list {
    overflow-y: auto;
    max-height: to-rem(320);
    background-color: var(--color-bg);
    border: to-rem(1) solid var(--color-border);
    border-top: 0;
  }

  &.s-small & {
    &__input {
      min-height: to-rem(40);
      padding-block: to-rem(5);
    }

    &__list {
      &-option {
        min-height: to-rem(36);
      }
    }
  }

  &.disabled {
    cursor: not-allowed;
    pointer-events: none;
  }

  &.disabled & {
    &__input {
      opacity: 0.5;
    }
  }
}
</style>
