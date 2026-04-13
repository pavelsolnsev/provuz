<template>
  <section class="listing-seo">
    <ATitle class="listing-seo__title" tag="h2" size="sm">{{ title }}</ATitle>

    <div class="listing-seo__text">
      <p class="listing-seo__text-part">{{ seoText.firstPart }}</p>

      <div v-if="seoText.statsLines.length" class="listing-seo__stats">
        <ul class="listing-seo__stats-list">
          <li v-for="(line, index) in seoText.statsLines" :key="index" class="listing-seo__stats-item">
            {{ line }}
          </li>
        </ul>
      </div>

      <button type="button" class="listing-seo__toggle" @click="toggleExpand">
        {{ isExpanded ? 'Свернуть' : 'Развернуть' }}
        <IconArrowDown class="listing-seo__toggle-icon" :class="{ 'listing-seo__toggle-icon--active': isExpanded }" />
      </button>

      <div class="listing-seo__text-expanded" :class="{ 'listing-seo__text-expanded--visible': isExpanded }">
        <p class="listing-seo__text-part">{{ seoText.secondPart }}</p>
        <p class="listing-seo__text-part">{{ seoText.thirdPart }}</p>
        <p class="listing-seo__text-part">{{ seoText.fourthPart }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { useListingSeoVuz, useListingSeoCollege } from '~/composables/useListingSeo';
import { useIndexStore } from '~/store/index';
import IconArrowDown from '~/components/_icons/IconArrowDown.vue';

const storeIndex = useIndexStore();

const isExpanded = ref(false);

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

// Определяем тип листинга и используем соответствующий composable
const isUniversity = computed(() => storeIndex.path === 'vuz');

const seoData = computed(() => {
  if (isUniversity.value) {
    return useListingSeoVuz();
  }
  return useListingSeoCollege();
});

const title = computed(() => seoData.value.title.value);
const seoText = computed(() => seoData.value.seoText.value);
</script>

<style lang="scss" scoped>
.listing-seo {
  &__title {
    font-size: to-rem(18);
    line-height: to-rem(24);
    margin-bottom: to-rem(16);

    @media (min-width: 768px) {
      margin-bottom: to-rem(24);
    }
  }

  &__text {
    color: var(--base-footer);
    font-weight: 400;
    font-size: to-rem(14);
    line-height: to-rem(22);
  }

  &__text-part {
    &:last-child {
      margin-bottom: 0;
    }
  }

  &__stats {
    padding: to-rem(16);
    background-color: var(--color-bg-secondary);
    border-radius: var(--border-radius-x2);

    &-list {
      list-style: disc;
      padding-left: to-rem(20);
      margin: 0;
    }

    &-item {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__text-expanded {
    display: none;
    margin-top: to-rem(16);

    &--visible {
      display: block;
    }
  }

  &__toggle {
    display: flex;
    align-items: center;
    gap: to-rem(5);
    font-size: to-rem(14);
    line-height: to-rem(24);
    font-weight: 500;
    color: var(--base-blue);
    background-color: inherit;
    border: none;
    cursor: pointer;
    padding: 0;

    &:hover {
      color: var(--base-blue-hover);
    }
  }

  &__toggle-icon {
    transition: transform 0.2s ease;

    &--active {
      transform: rotate(180deg);
    }
  }
}
</style>
