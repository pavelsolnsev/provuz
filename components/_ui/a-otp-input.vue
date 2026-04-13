<template>
  <div class="a-otp-input">
    <template v-for="(field, index) in fields" :key="index">
      <input
        ref="inputs"
        v-model="data[index]"
        name="inputCode"
        type="text"
        maxlength="1"
        inputmode="numeric"
        autocomplete="one-time-code"
        class="a-otp-input__element"
        :class="{ invalid }"
        @paste="handlePaste($event, index)"
        @input="handleInput($event, index)"
        @keydown.left="handleArrowLeft($event, index)"
        @keydown.right="handleArrowRight($event, index)"
        @keydown.backspace="handleDelete($event, index)"
        @focus="handleFocus"
      />
    </template>

    <span v-if="invalid" class="a-otp-input__message">Код введен некорректно</span>
  </div>
</template>

<script setup>
const props = defineProps({
  fields: {
    type: Number,
    default: 6
  },
  invalid: {
    type: Boolean,
    default: false
  },
  useAutofocus: {
    type: Boolean,
    default: false
  }
});

const data = ref(Array(props.fields).fill(''));
const inputs = ref([]);
const emit = defineEmits(['update:modelValue']);

watch(
  data,
  (newVal) => {
    const joinedValue = newVal.join('');
    const hasEmptyValues = newVal.some((val) => val === '');
    const allDigits = /^\d+$/.test(joinedValue);

    if (!hasEmptyValues && joinedValue.length === props.fields && allDigits) {
      emit('update:modelValue', joinedValue);
    } else {
      emit('update:modelValue', null);
    }
  },
  { deep: true }
);

watch(
  () => props.useAutofocus,
  (v) => {
    if (v) {
      nextTick(() => {
        if (inputs.value[0]) {
          inputs.value[0].focus();
        }
      });
    }
  },
  { immediate: true }
);

const handleInput = (e, index) => {
  const value = e.target.value;

  // Allow only digits
  if (!/^\d*$/.test(value)) {
    data.value[index] = '';
    return;
  }

  // Take only last character if multiple entered
  const lastChar = value.slice(-1);
  data.value[index] = lastChar;

  // Move focus to next input
  if (lastChar && index < props.fields - 1) {
    nextTick(() => {
      inputs.value[index + 1]?.focus();
    });
  }
};

const handlePaste = (e, startIndex) => {
  e.preventDefault();
  const pasteData = e.clipboardData.getData('text').replace(/\D/g, '');

  for (let i = 0; i < pasteData.length && startIndex + i < props.fields; i++) {
    data.value[startIndex + i] = pasteData[i];
  }

  const lastFilledIndex = Math.min(startIndex + pasteData.length - 1, props.fields - 1);
  nextTick(() => {
    if (lastFilledIndex >= 0 && inputs.value[lastFilledIndex]) {
      inputs.value[lastFilledIndex].focus();
    }
  });
};

const handleArrowLeft = (e, index) => {
  if (index > 0) {
    e.preventDefault();
    nextTick(() => {
      inputs.value[index - 1]?.focus();
    });
  }
};

const handleArrowRight = (e, index) => {
  if (index < props.fields - 1) {
    e.preventDefault();
    nextTick(() => {
      inputs.value[index + 1]?.focus();
    });
  }
};

const handleDelete = (e, index) => {
  if (e.key === 'Backspace' && !data.value[index] && index > 0) {
    e.preventDefault();
    nextTick(() => {
      inputs.value[index - 1]?.focus();
    });
  }
};

const handleFocus = (e) => {
  e.target.select();
};
</script>

<style lang="scss" scoped>
.a-otp-input {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: to-rem(8);

  &__element {
    width: to-rem(30);
    height: to-rem(38);
    background-color: var(--base-gray-20);
    border: 2px solid transparent;
    border-radius: var(--border-radius-x2);
    font-size: to-rem(22);
    line-height: to-rem(30);
    text-align: center;
    transition: border-color 0.3s ease, outline 0.3s ease;

    @media (min-width: 768px) {
      width: to-rem(40);
      height: to-rem(48);
    }

    &:nth-child(3) {
      margin-right: to-rem(8);
    }

    &:active,
    &:focus-visible {
      outline: none;
      border-color: var(--base-blue);
    }

    &.invalid {
      border-color: var(--base-red);
      background-color: #fff5f5;

      &:focus-visible {
        border-color: var(--base-red);
      }
    }

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      appearance: none;
      margin: 0;
    }

    &[type='number'] {
      appearance: textfield;
    }
  }

  &__message {
    width: 100%;
    color: var(--base-red);
    font-size: to-rem(14);
    line-height: to-rem(22);
    text-align: center;
  }
}
</style>
