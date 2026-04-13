<template>
  <component :is="tag" tabindex="0" role="option" @keyup.enter.prevent="onClickOption">
    <template v-if="withLinks">
      <component
        :is="withLinks ? `a` : 'span'"
        :href="`${route.path}${computedLink}`"
        class="a-select__link"
        itemprop="name"
        @click.prevent="onClickOption"
        >{{ named }}</component
      >
    </template>
    <template v-else>
      <component :is="withLinks ? `a` : 'span'" class="a-select__link" itemprop="name" @click.prevent="onClickOption">{{
        named
      }}</component>
    </template>
    <meta itemprop="position" :content="index + 1" />
  </component>
</template>

<script setup>
const route = useRoute();

const emit = defineEmits(['click']);

const props = defineProps({
  tag: {
    type: String,
    default: 'li'
  },
  option: {
    type: Object,
    default: () => {
      return {};
    }
  },
  withLinks: {
    type: Boolean,
    default: false
  },
  withLinksName: {
    type: String,
    default: ''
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
  itemText: {
    type: String,
    default: ''
  },
  index: {
    type: [String, Number, Object],
    default: ''
  }
});

const onClickOption = () => {
  emit('click');
};

const named = computed(() => {
  return props.itemText.length
    ? hasDotSeparator.value
      ? useConvertedText(props.option, props.itemText)
      : props.option[props.itemText]
    : props.option.name || props.option;
});

const computedLink = computed(() => {
  const newParams = { ...props.withLinksParams };

  if (props.withLinksName) {
    newParams[props.withLinksName] = props.option.slug || props.option.code;
  }

  // exception for one and ONLY ONE select "spec"
  if (props.withLinksName === 'spec') {
    delete newParams.group;
  } else {
    delete newParams.spec;
  }

  return useConvertedToQueryParams(useSortParams(props.withLinksOrder, newParams));
});
</script>

<style lang="scss" scoped>
.a-select {
  &__link {
    flex: 1;
    padding: to-rem(10) to-rem(16);
  }
}
</style>
