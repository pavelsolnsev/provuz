<template>
  <button :class="props.class" class="mobile-tab font-xs" @click="isShowPopup = true">
    Все специальности <IconArrowDown />
  </button>

  <APopup v-if="isShowPopup" :open="isShowPopup" popup-class="mobile-tab__popup" @close="isShowPopup = false">
    <ATitle class="mobile-tab__popup-title" tag="h2">Выберите направление</ATitle>

    <ARadioGroup
      v-model="activeItem"
      :options="items"
      name="tabSpecialties"
      trigger-position="left"
      class="mobile-tab__group"
    />
  </APopup>
</template>

<script setup>
import APopup from '~/components/_ui/a-popup.vue';
import ATitle from '~/components/_ui/a-title.vue';
import ARadioGroup from '~/components/_ui/a-radio-group.vue';
import IconArrowDown from '~/components/_icons/IconArrowDown.vue';

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  },
  class: {
    type: String,
    default: null
  }
});

const activeItem = ref(props.items[0]);
const isShowPopup = ref(false);
</script>

<style lang="scss">
.mobile-tab {
  font-size: to-rem(12);
  font-weight: 500;
  padding: to-rem(11) to-rem(16);
  background-color: transparent;
  border: none;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: to-rem(1) solid var(--base-blue);
  border-radius: var(--border-radius-x2);
  cursor: pointer;

  svg {
    width: to-rem(20);
    height: to-rem(20);

    path {
      fill: var(--base-black);
    }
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
