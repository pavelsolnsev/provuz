<template>
  <div class="a-view-list">
    <button class="a-view-list__button">
      <IconList />
    </button>

    <button class="a-view-list__button">
      <IconMap />
    </button>
  </div>
</template>

<script setup>
import IconList from '~/components/_icons/IconList.vue';
import IconMap from '~/components/_icons/IconMap.vue';

defineEmits(['handleList', 'handleMap']);
</script>

<style lang="scss">
.a-view-list {
  display: flex;
  gap: to-rem(8);

  &__button {
    background-color: transparent;
    border: none;
    cursor: pointer;
  }
}
</style>
