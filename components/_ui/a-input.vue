<template>
  <div :class="classes">
    <label v-if="label" :for="uid" class="a-input__label">{{ label }}</label>
    <div class="a-input__container" :class="{ required: error.active }">
      <div v-if="$slots.prepend" class="a-input__prepend">
        <slot name="prepend" />
      </div>
      <transition name="error">
        <span
          v-if="required && customPlaceholder && !isFocus && !valueThis"
          class="a-input__custom-placeholder"
          @click.stop
        >
          {{ customPlaceholder }} <span class="a-input__custom-placeholder-star">*</span>
        </span>
      </transition>
      <input
        v-if="mask"
        :id="uid"
        ref="input"
        v-model="valueThis"
        :type="type"
        :name="name"
        :placeholder="placeholder"
        :aria-placeholder="placeholder"
        :disabled="disabled"
        :v-maska="vMaska"
        :data-maska="dataMaska"
        :data-maska-tokens="dataMaskaTokens"
        :required="error.active"
        :maxlength="maxLength"
        class="a-input__textfield"
        @focus="isFocus = true"
        @blur="isFocus = false"
        @input="emit('input', valueThis)"
        @keyup.enter="emit('enter', valueThis)"
      />
      <input
        v-else
        :id="uid"
        ref="input"
        v-model="valueThis"
        class="a-input__textfield"
        :type="type"
        :name="name"
        :placeholder="placeholder"
        :aria-placeholder="placeholder"
        :disabled="disabled"
        :required="error.active"
        :autocomplete="autocomplete"
        @focus="isFocus = true"
        @blur="isFocus = false"
        @input="emit('input', valueThis)"
        @keyup.enter="emit('enter', valueThis)"
      />
      <div v-if="$slots.append" class="a-input__append">
        <slot name="append" />
      </div>
    </div>
    <transition name="error" mode="out-in">
      <span v-if="error.active" class="a-input__error-message">{{ error.text }}</span>
    </transition>
  </div>
</template>

<script lang="ts" setup>
import { vMaska } from 'maska/vue';

const props = defineProps({
  cssClass: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    default: null
  },
  modelValue: {
    type: String,
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  labelPosition: {
    type: String,
    validator(value: string) {
      return ['default', 'inside'].indexOf(value) !== -1;
    },
    default: 'default'
  },
  type: {
    type: String,
    default: 'text'
  },
  disabled: {
    type: Boolean,
    required: false
  },
  placeholder: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    validator(value: string) {
      return ['large', 'medium', 'small'].indexOf(value) !== -1;
    },
    default: 'medium'
  },
  variant: {
    type: String,
    validator(value: string) {
      return ['primary', 'noborder'].indexOf(value) !== -1;
    },
    default: 'primary'
  },
  borderRadius: {
    type: String,
    default: ''
  },
  block: {
    type: Boolean,
    default: false
  },
  mask: {
    type: Boolean,
    default: false
  },
  vMaska: {
    type: Boolean,
    required: false
  },
  dataMaska: {
    type: String,
    default: ''
  },
  dataMaskaTokens: {
    type: String,
    default: ''
  },
  regularValue: {
    type: Boolean,
    default: false
  },
  required: {
    type: Boolean,
    default: false
  },
  customPlaceholder: {
    type: String,
    default: null
  },
  maxLength: {
    type: Number,
    default: 20
  },
  errorParams: {
    type: Object,
    default: null
  },
  autocomplete: {
    type: String,
    default: null
  }
});

const emit = defineEmits(['update:modelValue', 'input', 'enter', 'focus']);

const uid = useId();
const input = ref(null);
const isFocus = ref(false);

defineExpose({ input });

const error = shallowReactive({
  active: false,
  text: 'Необходимо заполнить поле'
});

watch(
  () => props.errorParams,
  (v) => {
    if (v) {
      Object.assign(error, v);
    }
  }
);

watch(isFocus, (value) => {
  emit('focus', value);

  if (!props.required) {
    return;
  }

  if (!value) {
    if (!valueThis.value) {
      error.active = true;
      error.text = 'Необходимо заполнить поле';
      return;
    }
    if (props.regularValue) {
      error.active = true;
      error.text = 'Поле заполнено некорректно';
      return;
    }

    error.active = false;
  }

  if (value) {
    error.active = false;
  }
});

const valueThis = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit('update:modelValue', newValue);
  }
});

const classes = computed(() => ({
  'a-input': true,
  [`s-${props.size}`]: props.size,
  [`v-${props.variant}`]: props.variant,
  'block': props.block,
  'focus': isFocus.value,
  [`${props.cssClass}`]: true
}));
</script>

<style lang="scss" scoped>
.a-input {
  --color-text: var(--base-black);
  --color-text-placeholder: var(--base-gray-40, #a4abb5);
  --color-bg: var(--base-white, #fff);
  --color-border: var(--base-gray-20, #e7e7f3);
  --color-border-focus: var(--base-blue, #005bf2);
  --border-radius: var(--border-radius-x1, 4px);
  background-color: var(--color-bg);

  position: relative;
  display: inline-block;
  flex: 1;

  .error-enter-from,
  .error-leave-to {
    opacity: 0;
    transform: translateY(-5px);
  }

  .error-enter-to,
  .error-leave-from {
    opacity: 1;
    transform: translateY(0);
  }

  &__label {
    display: inline-block;
    margin-bottom: to-rem(2);
    font-size: to-rem(14);
    font-weight: 700;
  }

  &__container {
    position: relative;
    display: flex;
    flex: 1;
    align-items: center;
    background-color: var(--color-bg);
    border: to-rem(1) solid var(--color-border);
    border-radius: var(--border-radius);

    &:has(input[type='text']:invalid) {
      border-color: var(--base-red);
    }

    &.required {
      border-color: var(--base-red);
    }
  }

  &__textfield {
    position: relative;
    width: 100%;
    padding: 0;
    color: var(--color-text);
    background-color: transparent;
    z-index: 2;
    border: 0;
    outline: none;
    font-family: inherit;
    font-size: to-rem(14);
    font-weight: 400;
    line-height: to-rem(22);

    &::placeholder {
      color: var(--base-gray-80);
      font-size: to-rem(12);
      font-size: inherit;
      transition: all 0.3s ease;
    }

    &:focus::placeholder {
      opacity: 0;
    }

    // Автозаполнение
    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 1000px var(--color-bg) inset !important;
      -webkit-text-fill-color: var(--color-text) !important;
      transition: background-color 5000s ease-in-out 0s;
    }

    // Firefox
    &:-moz-autofill,
    &:autofill,
    &:autofill:hover,
    &:autofill:focus,
    &:autofill:active {
      box-shadow: 0 0 0 1000px var(--color-bg) inset !important;
      color: var(--color-text) !important;
      caret-color: var(--color-text);
    }
  }

  &__custom-placeholder {
    position: absolute;
    z-index: 1;
    display: flex;
    color: var(--color-text-placeholder);
    font-size: to-rem(14);
    font-weight: 500;
    cursor: text;
    user-select: none;
    transition: all 0.3s ease;

    &:focus {
      opacity: 0;
    }

    &-star {
      color: var(--base-red);
    }
  }

  &__error-message {
    margin-top: to-rem(4);
    color: var(--base-red);
    opacity: 1;
    font-size: to-rem(14);
    line-height: to-rem(22);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  // variants
  &.v-noborder & {
    &__container {
      border-color: transparent;
    }
  }

  // sizes
  &.s-small & {
    &__container {
      padding-right: to-rem(8);
      padding-left: to-rem(8);
    }

    &__append {
      margin-left: to-rem(8);
    }

    &__prepend {
      margin-right: to-rem(8);
    }

    &__textfield {
      height: to-rem(42);
    }
  }

  &.s-medium & {
    &__container {
      padding-right: to-rem(8);
      padding-left: to-rem(8);
    }

    &__append {
      margin-left: to-rem(8);
    }

    &__prepend {
      margin-right: to-rem(8);
    }

    &__textfield {
      height: to-rem(46);
    }
  }

  // conditions
  &.block {
    display: flex;
    width: 100%;
  }

  // active
  &.focus & {
    &__container {
      border-color: var(--color-border-focus);

      &.required {
        border-color: var(--base-red);
      }
    }
  }

  &.v-noborder.focus & {
    &__container {
      border-color: transparent;
    }
  }
}
</style>
