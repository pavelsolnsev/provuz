<template>
  <ul v-if="items?.length" class="sort">
    <li v-for="(item, index) of items" :key="item.id || index">
      <button :class="{ active: activeItemIdx === index }" class="sort__item" @click="handleActive(item, index)">
        {{ item.name }}
      </button>
    </li>
  </ul>
</template>

<script setup>
const emit = defineEmits(['active']);
const props = defineProps({
  items: {
    type: Array,
    required: true
    /**
     * Example:
     * [{ id: 1, name: 'Название', active: true }]
     */
  }
});
const findActiveIdx = props.items.findIndex((el) => el.active) || 0;
const activeItemIdx = ref(findActiveIdx);

const handleActive = (item, index) => {
  if (index !== activeItemIdx.value) {
    emit('active', item);
    activeItemIdx.value = index;
  }
};
</script>

<style lang="scss">
.sort {
  display: flex;
  gap: to-rem(16);

  &__item {
    border: none;
    background-color: inherit;
    font-size: to-rem(12);
    line-height: to-rem(20);
    color: var(--base-blue);
    cursor: pointer;

    &.active {
      cursor: default;
      color: var(--color-text-primary);
    }
  }
}
</style>
