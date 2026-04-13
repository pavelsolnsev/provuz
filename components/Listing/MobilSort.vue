<template>
  <button class="mobil-sort" @click="isShowPopup = !isShowPopup">
    <IconSort />
  </button>

  <APopup v-if="isShowPopup" :open="isShowPopup" popup-class="mobil-sort__popup" @close="isShowPopup = false">
    <ATitle class="mobil-sort__popup-title" tag="h2">Сортировать</ATitle>

    <ARadioGroup
      v-model="sortItem"
      :options="sortData"
      name="levelOptions"
      trigger-position="left"
      class="mobil-sort__group"
    />
  </APopup>
</template>

<script setup>
import APopup from '~/components/_ui/a-popup.vue';
import ARadioGroup from '~/components/_ui/a-radio-group.vue';
import ATitle from '~/components/_ui/a-title.vue';
import IconSort from '~/components/_icons/IconSort.vue';

const sortData = [
  { name: 'По популярности', slug: 'popular' },
  { name: 'По цене', slug: 'price' },
  { name: 'По рейтингу', slug: 'rating' }
];
const sortItem = ref(sortData[0]);
const isShowPopup = ref(false);
</script>

<style lang="scss">
.mobil-sort {
  padding: to-rem(16) to-rem(20);
  background-color: var(--base-gray-10);
  border: none;
  outline: to-rem(1) solid var(--base-gray-20);
  border-radius: var(--border-radius-x2);
  transition: background 0.4s ease-in-out;

  &:focus-visible,
  &:hover {
    background-color: var(--base-gray-20);
  }

  &__popup {
    width: 100%;
    top: 0;
    right: 0;
    border-radius: 0;
    height: 100%;
    padding: to-rem(50) to-rem(20);
    background-color: var(--base-gray-10);

    &-title {
      font-weight: 700;
      font-size: to-rem(20);
      line-height: to-rem(26);
      margin-bottom: to-rem(24);
    }
  }

  &__group {
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
  }
}
</style>
