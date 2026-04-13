<template>
  <label :class="classes" :for="checkbox?.id" tabindex="0" @keydown.enter.space.prevent="handleChange">
    <div class="a-checkbox__box" :style="boxSize ? `width: ${boxSize}px; height: ${boxSize}px` : null">
      <input
        ref="checkbox"
        v-model="localValue"
        v-uid
        class="a-checkbox__input visually-hidden"
        type="checkbox"
        :checked="localValue"
        :disabled="disabled"
        tabindex="-1"
        @change="handleChange"
      />
      <div class="a-checkbox__switch">
        <IconCheckboxTrigger v-if="modelValue" class="a-checkbox__switch-icon" />
      </div>
    </div>

    <div class="a-checkbox__label">
      <!-- eslint-disable vue/no-v-html -->
      <p class="a-checkbox__label-text" v-html="labelText"></p>
    </div>

    <template v-if="localValue">
      <a
        v-if="withLinks && !disabled"
        :data-href="`${route.path}${computedLink}`"
        tabindex="-1"
        class="a-checkbox__link visually-hidden"
        >{{ labelText }}</a
      >
    </template>
    <template v-else>
      <a
        v-if="withLinks && !disabled"
        :href="`${route.path}${computedLink}`"
        tabindex="-1"
        class="a-checkbox__link visually-hidden"
        >{{ labelText }}</a
      >
    </template>
  </label>
</template>

<script setup>
import IconCheckboxTrigger from '~/components/_icons/IconCheckboxTrigger.vue';

const props = defineProps({
  checked: {
    type: Boolean,
    default: false
  },

  labelText: {
    type: String,
    default: ''
  },

  disabled: {
    type: Boolean,
    required: false
  },

  boxPosition: {
    type: String,
    validator(value) {
      return ['left', 'right'].indexOf(value) !== -1;
    },
    default: 'left'
  },

  modelValue: {
    type: Boolean,
    default: false
  },

  block: {
    type: Boolean,
    default: false
  },

  type: {
    type: String,
    validator(value) {
      return ['primary'].indexOf(value) !== -1;
    },
    default: 'primary'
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

  boxSize: {
    type: String,
    default: '',
    required: false
  }
});

const route = useRoute();
const checkbox = ref(null);

const localValue = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit('input', newValue);
  }
});

const computedLink = computed(() => {
  const newParams = { ...props.withLinksParams };

  if (props.withLinksName) {
    newParams[props.withLinksName] = 'y';
  }

  if (localValue.value) {
    delete newParams[props.withLinksName];
  }

  return useConvertedToQueryParams(useSortParams(props.withLinksOrder, newParams));
});

const emit = defineEmits(['input', 'change', 'update:modelValue']);

const handleChange = () => {
  emit('update:modelValue', !localValue.value);
  emit('change', !localValue.value);
};

const classes = computed(() => ({
  'a-checkbox': true,
  [`v-${props.type}`]: true,
  'block': props.block,
  'checked': props.modelValue,
  'disabled': props.disabled
}));
</script>

<style lang="scss" scoped>
.a-checkbox {
  position: relative;
  display: flex;
  align-items: flex-start;
  transition: all 0.25s ease-in-out;
  cursor: pointer;
  align-items: center;
  line-height: to-rem(22);
  color: var(--base-black);

  &__input {
    display: none;
  }

  &__box {
    margin-right: to-rem(8);
  }

  &__switch {
    width: to-rem(14);
    height: to-rem(14);
    border-radius: to-rem(2);
    border: to-rem(1) solid var(--base-gray-40);

    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__label {
    &-text {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &.checked & {
    &__switch {
      background-color: var(--base-blue);
      border-color: var(--base-blue);
    }
  }

  &.disabled {
    opacity: 0.4;
    pointer-events: none;
  }
}
</style>
