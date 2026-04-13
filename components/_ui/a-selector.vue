<template>
  <template v-if="hasLink">
    {{ modelValue }}
    <a
      :data-href="modelValue ? `${route.path}${computedLink}` : undefined"
      :href="!modelValue ? `${route.path}${computedLink}` : undefined"
      class="a-selector"
      :class="classes"
      @click.prevent="changeRoute"
    >
      <span class="a-selector__switch">
        <IconCheckboxTrigger v-if="modelValue" class="a-checkbox__switch-icon" />
      </span>
      <span class="a-selector__label">{{ label }}</span>
    </a>
  </template>
  <template v-else>
    <span class="a-selector" :class="classes">
      <span class="a-selector__switch">
        <IconRadio v-if="checked && type === 'radio'" />
        <IconCheckboxTrigger v-if="modelValue && type === 'check'" class="a-checkbox__switch-icon" />
      </span>
      <span class="a-selector__label">{{ label }}</span>
    </span>
  </template>
</template>

<script setup>
import IconCheckboxTrigger from '~/components/_icons/IconCheckboxTrigger.vue';
import IconRadio from '~/components/_icons/IconRadio.vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    validator(value) {
      return ['check', 'radio'].indexOf(value) !== -1;
    },
    default: 'check'
  },
  hasLink: {
    type: Boolean,
    default: false
  },
  label: {
    type: String,
    default: ''
  },
  checked: {
    type: Boolean,
    required: false
  },
  disabled: {
    type: Boolean,
    required: false
  },
  linkName: {
    type: String,
    default: ''
  },
  linksParams: {
    type: Object,
    default: () => {
      return {};
    }
  },
  linksOrder: {
    type: Array,
    default: () => {
      return [];
    },
    required: false
  }
});

const route = useRoute();
const router = useRouter();

const changeRoute = () => {
  const newParams = { ...props.linksParams };

  if (props.linkName && props.type === 'check') {
    newParams[props.linkName] = 'y';
  }

  if (props.modelValue) {
    delete newParams[props.linkName];
  }

  router.replace({ path: route.path, query: useSortParams(props.linksOrder, newParams) });
};

const computedLink = computed(() => {
  const newParams = { ...props.linksParams };

  if (props.linkName && props.type === 'check') {
    newParams[props.linkName] = 'y';
  }

  if (props.modelValue) {
    delete newParams[props.linkName];
  }

  return useConvertedToQueryParams(useSortParams(props.linksOrder, newParams));
});

const classes = computed(() => ({
  [`${props.type}`]: true,
  checked: props.modelValue || props.checked,
  disabled: props.disabled
}));
</script>

<style lang="scss" scoped>
.a-selector {
  display: flex;
  align-items: flex-start;
  border-radius: var(--border-radius-x2);
  padding: to-rem(14) to-rem(16);
  background-color: var(--base-gray-10);
  transition: all 0.25s ease-in-out;

  &:hover {
    background-color: var(--base-gray-20);
    cursor: pointer;
  }

  &__label {
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--base-gray-80);
    line-height: to-rem(12);
  }

  &__switch {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    width: to-rem(12);
    height: to-rem(12);
    margin-right: to-rem(12);
    background-color: var(--base-gray-10);
    border: to-rem(1) solid var(--base-gray-60);
  }

  &.radio & {
    &__switch {
      border-radius: 100%;
    }
  }

  &.radio.checked {
    background-color: var(--base-yellow);
  }

  &.radio.checked & {
    &__switch {
      background-color: var(--base-black);
      border: to-rem(1) solid var(--base-black);
    }

    &__label {
      color: var(--base-black);
    }
  }

  &.check & {
    &__switch {
      border-radius: to-rem(1);
    }
  }

  &.check.checked & {
    &__switch {
      background-color: var(--base-blue);
      border-color: var(--base-blue);
    }
  }

  &.disabled {
    cursor: not-allowed;
    pointer-events: none;
  }

  &.disabled & {
    &__switch {
      background-color: var(--base-white);
      border-color: var(--base-gray-80);
      opacity: 0.5;
    }

    &__label {
      opacity: 0.5;
    }
  }
}
</style>
