<template>
  <button :class="props.class" class="filter-mobile" @click="isShowPopup = !isShowPopup">
    <IconFilter />
    <span class="font-sm filter-mobile__title"> Фильтры </span>
  </button>

  <ClientOnly>
    <Teleport to="body">
      <APopupSearchable
        v-if="isShowPopup"
        :open="isShowPopup"
        popup-class="filter-mobile__popup"
        @close="isShowPopup = false"
      >
        <ATitle class="filter-mobile__popup-title" tag="div">Фильтры</ATitle>

        <ListingFilter
          class="filter-mobile__filter"
          :type="type"
          :hide-fields="hideFields"
          :zero-filters="zeroFilters"
          :is-hide-zero="isHideZero"
          @change="filterHandler"
        />

        <AButton class="filter-mobile__button" block @click="filterReset">Сбросить</AButton>
      </APopupSearchable>
    </Teleport>
  </ClientOnly>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import APopupSearchable from '~/components/_ui/a-popup-searchable.vue';
import ATitle from '~/components/_ui/a-title.vue';
import IconFilter from '~/components/_icons/IconFilter.vue';

const emit = defineEmits(['clear', 'change']);
const props = defineProps({
  class: {
    type: String,
    default: null
  },
  hideFields: {
    type: Array,
    default: () => []
  },
  type: {
    type: String,
    default: 'university'
  },
  zeroFilters: {
    type: Object,
    default: () => {
      return {};
    }
  },
  isHideZero: {
    type: Boolean,
    default: false
  }
});
const isShowPopup = ref(false);

const filterHandler = ($event) => {
  emit('change', $event);
  isShowPopup.value = false;
};

const filterReset = () => {
  emit('clear');
  isShowPopup.value = false;
};
</script>

<style lang="scss">
.filter-mobile {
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
    border: 0;
  }

  &__button.a-button {
    margin-top: auto;
    flex-shrink: 0;
  }
}
</style>
