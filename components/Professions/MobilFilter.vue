<template>
  <button :class="props.class" class="prof-filter-mobile" @click="isShowPopup = !isShowPopup">
    <IconFilter />
    <span class="font-sm prof-filter-mobile__title"> Фильтры </span>
  </button>

  <ClientOnly>
    <Teleport to="body">
      <APopupSearchable
        v-if="isShowPopup"
        :open="isShowPopup"
        popup-class="prof-filter-mobile__popup"
        @close="isShowPopup = false"
      >
        <ATitle class="prof-filter-mobile__popup-title" tag="h3">Фильтры</ATitle>

        <ProfessionsCategories
          v-model="selectedCategories"
          :items="items"
          is-mobile
          is-hide-scroll
          @change-filter="emit('change-filter', $event), (isShowPopup = false)"
        />
      </APopupSearchable>
    </Teleport>
  </ClientOnly>
</template>

<script setup>
import APopupSearchable from '~/components/_ui/a-popup-searchable.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { DEFAULT_CATEGORIES } from '~/shared/constants';
import IconFilter from '~/components/_icons/IconFilter.vue';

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

const emit = defineEmits(['change-filter']);

const selectedCategories = defineModel({ default: DEFAULT_CATEGORIES });

const isShowPopup = ref(false);
</script>

<style lang="scss">
.prof-filter-mobile {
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
