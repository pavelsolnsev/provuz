<template>
  <div v-if="computedOptions?.length" class="a-selector-group">
    <ASelector
      v-for="option in computedOptions"
      :key="option"
      type="radio"
      :label="option.name"
      :checked="option.checked"
    />
  </div>
</template>

<script setup>
import ASelector from '~/components/_ui/a-selector.vue';

const props = defineProps({
  options: {
    type: Array,
    default: () => {
      return [];
    }
  },
  modelValue: {
    type: Boolean,
    default: false
  }
});

const computedOptions = computed(() => {
  return props.options.map((i) => {
    return {
      ...i,
      checked: i.slug === props.modelValue.slug
      //disabled: props.optionsExcluded.includes(i.slug)
    };
  });
});
</script>

<style lang="scss" scoped>
.a-selector-group {
  display: flex;
  flex-direction: column;
  gap: to-rem(8);
}
</style>
