<template>
  <div
    class="prof-categories"
    :class="{
      'bg-block': !isMobile,
      'mobile': isMobile
    }"
  >
    <ARadioGroup
      v-model="selectedCategories"
      :options="items"
      item-id="slug"
      name="categories"
      trigger-position="left"
      class="prof-categories__groups"
      :class="{
        scroll: !isHideScroll
      }"
      @click="handleChange"
    />
  </div>
</template>

<script setup>
import ARadioGroup from '~/components/_ui/a-radio-group.vue';
import { DEFAULT_CATEGORIES } from '~/shared/constants';

defineProps({
  items: {
    type: Array,
    default: () => []
  },
  isMobile: {
    type: Boolean,
    default: false
  },
  isHideScroll: {
    type: Boolean,
    default: false
  }
});
const emit = defineEmits(['change-filter']);

const selectedCategories = defineModel({ default: DEFAULT_CATEGORIES });

const handleChange = () => {
  if (!selectedCategories.value?.slug) return;
  emit('change-filter', selectedCategories.value?.slug);
};
</script>

<style lang="scss" scoped>
.prof-categories {
  overflow: auto;
  padding: to-rem(12);
  height: max-content;
  flex-basis: 100%;
  max-width: to-rem(260);

  &.mobile {
    max-width: 100%;
    margin-bottom: to-rem(24);
  }

  &__groups {
    width: 100%;
    max-height: to-rem(1300);
    overflow: visible;

    &:deep(.a-radio-group__item):not(:last-child) {
      margin-bottom: to-rem(16);
    }

    &.scroll {
      overflow: auto;
      @include block-scroll;

      &::-webkit-scrollbar {
        width: to-rem(3);
      }

      &::-webkit-scrollbar-track,
      &::-webkit-scrollbar {
        background-color: var(--base-gray-10);
      }

      &::-webkit-scrollbar-thumb {
        background: var(--base-gray-20);
      }
    }
  }
}
</style>
