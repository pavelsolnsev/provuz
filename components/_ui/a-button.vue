<template>
  <button
    v-if="!isLink"
    class="a-button"
    :to="to"
    :type="type"
    :class="classes"
    :disabled="disabled"
    :style="`${width ? 'width:' + width : ''}`"
    role="button"
    :aria-label="areaLabel || label"
  >
    <slot name="prepend-icon"></slot>
    <slot name="default">
      <span class="a-button__label">{{ label }}</span>
    </slot>
    <slot name="append-icon"></slot>
  </button>
  <NuxtLink
    v-else
    class="a-button"
    :to="to"
    :class="classes"
    :disabled="disabled"
    :style="`${width ? 'width:' + width : ''}`"
    :aria-label="areaLabel || label"
  >
    <slot name="prepend-icon"></slot>
    <slot name="default">
      <span class="a-button__label">{{ label }}</span>
    </slot>
    <slot name="append-icon"></slot>
  </NuxtLink>
</template>

<script setup>
const props = defineProps({
  label: {
    type: String,
    default: ''
  },
  areaLabel: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    required: false
  },
  type: {
    type: String,
    default: 'button'
  },
  iconLink: {
    type: String,
    default: '',
    required: false
  },
  block: {
    type: Boolean,
    default: false
  },
  rounding: {
    type: Boolean,
    default: false
  },
  /**
   * @example
   * large | medium | small
   */
  size: {
    type: String,
    validator(value) {
      return ['large', 'medium', 'small'].indexOf(value) !== -1;
    },
    default: 'medium'
  },
  width: {
    type: String,
    default: '',
    required: false
  },
  /**
   * @example
   * primary | secondary | secondary-outline | tertiary | quaternary
   */
  variant: {
    type: String,
    validator(value) {
      return (
        ['primary', 'secondary', 'secondary-outline', 'tertiary', 'quaternary', 'n-primary', 'n-outline'].indexOf(
          value
        ) !== -1
      );
    },
    default: 'primary'
  },
  prependIcon: {
    type: String,
    default: '',
    required: false
  },
  isLink: {
    type: Boolean,
    default: false
  },
  to: {
    type: [String, Object],
    default: null
  }
});

const classes = computed(() => ({
  [`v-${props.variant}`]: true,
  [`s-${props.size}`]: true,
  rounding: props.rounding,
  disabled: props.disabled,
  block: props.block
}));
</script>

<style lang="scss" scoped>
.a-button {
  --primary-text: var(--base-white);
  --primary-bg: var(--base-blue);
  --primary-border: var(--base-blue);
  --primary-bg-hover: var(--base-blue-hover);
  --primary-border-hover: var(--base-blue-hover);
  --secondary-text: var(--base-white);
  --secondary-bg: var(--base-black);
  --secondary-border: var(--base-black);
  --secondary-bg-hover: var(--base-purple-hover);
  --secondary-border-hover: var(--base-purple-hover);
  --tertiary-text: var(--base-black);
  --tertiary-bg: var(--base-gray-20);
  --tertiary-border: var(--base-gray-20);
  --tertiary-text-hover: var(--base-white);
  --tertiary-bg-hover: var(--base-black);
  --tertiary-border-hover: var(--base-black);
  --disabled-text: var(--base-gray-40);
  --disabled-bg: var(--base-gray-10);
  --disabled-border: var(--base-gray-10);

  --n-primary-text: var(--base-black);
  --n-primary-bg: #ffcc00;
  --n-primary-border: #ffcc00;

  --n-outline-text: var(--base-black);
  --n-outline-bg: tranparent;
  --n-outline-border: #d5e0ea;

  display: inline-flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-width: to-rem(1);
  border-style: solid;
  outline: none;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s ease-in-out;

  &.s-small {
    padding: to-rem(9) to-rem(9);
    border-radius: var(--border-radius-x2);
    font-size: to-rem(12);
    line-height: to-rem(20);
  }

  &.s-medium {
    height: to-rem(48);
    padding: 0 to-rem(16);
    border-radius: var(--border-radius-x2);
    font-size: to-rem(14);
  }

  &.s-large {
    padding: to-rem(17) to-rem(18);
    border-radius: var(--border-radius-x2);
    font-size: to-rem(14);
    line-height: to-rem(20);
  }

  &.v-primary {
    color: var(--primary-text);
    background-color: var(--primary-bg);
    border-color: var(--primary-border);

    &:hover {
      background-color: var(--primary-bg-hover);
      border-color: var(--primary-border-hover);
    }
  }

  &.v-n-primary {
    border-radius: var(--border-radius-x2);
    font-size: to-rem(14);
    font-weight: 600;
    color: var(--n-primary-text);
    background-color: var(--n-primary-bg);
    border-color: var(--n-primary-border);

    &:focus-visible {
      border: to-rem(2) solid var(--n-primary-text);
    }
  }

  &.v-n-outline {
    border-radius: var(--border-radius-x2);
    font-size: to-rem(14);
    font-weight: 600;
    color: var(--n-outline-text);
    background-color: var(--n-outline-bg);
    border-color: var(--n-outline-border);

    &:focus-visible {
      border: to-rem(2) solid var(--n-primary-text);
    }
  }

  &.v-secondary {
    color: var(--secondary-text);
    background-color: var(--secondary-bg);
    border-color: var(--secondary-border);

    &:hover {
      background-color: var(--secondary-bg-hover);
      border-color: var(--secondary-border-hover);
    }

    &:focus-visible {
      border: to-rem(2) solid var(--base-white);
    }
  }

  &.v-tertiary {
    color: var(--tertiary-text);
    background-color: var(--tertiary-bg);
    border-color: var(--tertiary-border);

    &:hover {
      color: var(--tertiary-text-hover);
      background-color: var(--tertiary-bg-hover);
      border-color: var(--tertiary-border-hover);
    }
  }

  &.v-quaternary {
    color: var(--color-text-primary);
    background-color: var(--base-yellow);
    border: none;

    &:hover {
      background-color: var(--base-yellow-hover);
    }
  }

  &.rounding {
    border-radius: var(--border-radius-x10);
  }

  &.block {
    display: flex;
    width: 100%;
  }

  &.disabled {
    color: var(--disabled-text);
    background-color: var(--disabled-bg);
    border-color: var(--disabled-border);

    &:hover {
      color: var(--disabled-text);
      background-color: var(--disabled-bg);
      border-color: var(--disabled-border);
      cursor: not-allowed;
    }
  }
}
</style>
