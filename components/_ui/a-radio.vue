<template>
  <div class="a-radio" :class="classes" @click="onLabelClick">
    <input
      class="a-radio__input visually-hidden"
      type="radio"
      :checked="isChecked"
      :value="value"
      :disabled="isDisabled"
      v-bind="$attrs"
    />
    <div class="a-radio__container">
      <div class="a-radio__trigger" :class="triggerClasses"></div>
      <label class="a-radio__text">
        <template v-if="withLinks">
          {{ label }}
          <NuxtLink v-if="!isDisabled" :to="`${route.path}${coputedLink(value.slug)}`" class="visually-hidden">{{
            label
          }}</NuxtLink>
        </template>
        <template v-else>
          {{ label }}
        </template>
      </label>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  label: {
    type: String,
    default: ''
  },

  modelValue: {
    type: [String, Number, Object],
    default: ''
  },

  value: {
    type: [String, Number, Object],
    required: true
  },

  variant: {
    type: String,
    validator(value) {
      return ['primary'].indexOf(value) !== -1;
    },
    default: 'primary'
  },

  triggerPosition: {
    type: String,
    validator(value) {
      return ['left', 'right'].indexOf(value) !== -1;
    },
    default: 'left'
  },

  itemId: {
    type: [String, Number],
    default: ''
  },

  disabled: {
    type: Boolean,
    default: false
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
  }
});

const route = useRoute();
const emit = defineEmits(['update:modelValue']);

const isChecked = computed(() => props.modelValue && props.modelValue[props.itemId] === props.value[props.itemId]);
const isDisabled = computed(() => props.disabled);

const coputedLink = (option) => {
  let newParams = {};

  if (props.withLinksName !== 'level') {
    newParams = { ...props.withLinksParams };
  }

  if (props.withLinksName && option !== 'default' && option !== '') {
    newParams[props.withLinksName] = option;
  }

  if (props.withLinksName === 'spec' && props.withLinksParams.group === undefined) {
    newParams[props.withLinksName] = props.value[props.itemId];
  }

  if (props.withLinksName === 'base' && option === '') {
    delete newParams[props.withLinksName];
  }

  return useConvertedToQueryParams(useSortParams(props.withLinksOrder, newParams));
};

const onLabelClick = () => {
  if (isDisabled.value) return;
  emit('update:modelValue', props.value);
};

const classes = computed(() => ({
  [`v-${props.variant}`]: true,
  active: isChecked.value,
  disabled: isDisabled.value
}));

const triggerClasses = computed(() => ({
  [`${props.triggerPosition}`]: true,
  active: isChecked.value,
  disabled: isDisabled.value
}));
</script>

<style lang="scss">
.a-radio {
  width: 100%;
  display: block;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  line-height: to-rem(22);
  color: var(--base-black);
  transition: all 0.25s ease-in-out;

  &__input {
    display: none;
  }

  &__container {
    gap: to-rem(8);
    display: flex;
  }

  &__trigger {
    margin-top: to-rem(2);
    flex-basis: to-rem(14);
    width: to-rem(14);
    height: to-rem(14);
    position: relative;
    background-color: var(--base-gray-10);
    border: to-rem(1) solid var(--base-gray-40);
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__text {
    flex: 1;
    cursor: pointer;
    font-size: to-rem(14);
  }

  &__trigger.active {
    background-color: var(--base-white);
    border: to-rem(1) solid var(--base-blue);

    &::before {
      position: absolute;
      content: '';
      width: to-rem(8);
      height: to-rem(8);
      background-color: var(--base-blue);
      border-radius: 100%;
      top: 2px;
      left: 2px;
    }
  }

  &.disabled {
    opacity: 0.4;
    pointer-events: none;
  }
}
</style>
