<template>
  <button :class="props.class" class="mobil-ege-filter" @click="isShowPopup = !isShowPopup">
    <IconFilter />
    <span class="font-sm mobil-ege-filter__title"> Фильтр </span>
  </button>

  <ClientOnly>
    <Teleport to="body">
      <APopupSearchable
        v-if="isShowPopup"
        :open="isShowPopup"
        popup-class="mobil-ege-filter__popup"
        @close="isShowPopup = false"
      >
        <CityEgeFilter class="mobil-ege-filter__filter" :data="data" :zero-filter="zeroFilter" @change="filterHandler" />

        <AButton class="mobil-ege-filter__button" variant="quaternary" block @click="emit('clear-chips')"
          >Сбросить</AButton
        >
      </APopupSearchable>
    </Teleport>
  </ClientOnly>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import APopupSearchable from '~/components/_ui/a-popup-searchable.vue';
import IconFilter from '~/components/_icons/IconFilter.vue';

const emit = defineEmits(['remove-chips-item', 'clear-chips', 'change-filter']);
const props = defineProps({
  class: {
    type: String,
    default: null
  },
  chipsData: {
    type: Array,
    default: () => []
  },
  data: {
    type: Array,
    default: () => []
  },
  zeroFilter: {
    type: Array,
    default: () => []
  }
});
const isShowPopup = ref(false);

const filterHandler = ($event) => {
  emit('change-filter', $event);
  isShowPopup.value = false;
};
</script>

<style lang="scss">
.mobil-ege-filter {
  background-color: transparent;
  border: none;
  display: flex;
  gap: to-rem(8);
  justify-content: space-between;
  align-items: center;
  transition: background 0.4s ease-in-out;

  &:focus-visible,
  &:hover {
    background-color: var(--base-gray-20);
  }

  &__title {
    font-weight: 500;
  }

  &__popup {
    overflow: auto;
    width: 100%;
    top: 0;
    right: 0;
    border-radius: 0;
    height: 100%;
    padding: to-rem(50) to-rem(20) to-rem(32);
    background-color: var(--base-white);
    display: flex;
    flex-direction: column;

    &-title {
      margin-bottom: to-rem(24);
    }
  }

  &__filter {
    width: 100%;
    padding: 0;
  }

  &__button.a-button {
    margin-top: auto;
    flex-shrink: 0;
  }
}
</style>
