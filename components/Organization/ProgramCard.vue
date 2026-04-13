<template>
  <article class="program-card">
    <div v-if="breadcrumbs?.length" class="program-card__breadcrumbs font-s">
      <template v-for="(item, index) in breadcrumbs" :key="index">
        <p v-if="item.active" :class="{ active: item.active }" class="program-card__breadcrumb">{{ item.name }}</p>
        <span v-else class="program-card__breadcrumb font-s">{{ item.name }}</span>
      </template>
    </div>

    <div class="program-card__name">{{ name }}</div>

    <ul v-if="chips?.length" class="program-card__chips-wrapper">
      <li
        v-for="(item, index) in chips"
        :key="index"
        class="program-card__chips font-xs"
        :class="{ large: item.large }"
      >
        {{ item.label }}:
        <template v-if="item.chips?.length">
          <span v-for="(chip, chipsIndex) in item.chips" :key="chipsIndex" class="program-card__chips-item">{{
            chip
          }}</span>
        </template>
      </li>
    </ul>

    <footer class="program-card__action">
      <AButton variant="n-primary" block @click="emit('action')">Поступить</AButton>
    </footer>
  </article>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';

defineProps({
  breadcrumbs: {
    type: Array,
    default: () => []
  },
  name: {
    type: String,
    required: true
  },
  chips: {
    type: Array,
    default: () => []
  }
});
const emit = defineEmits(['action']);
</script>

<style lang="scss" scoped>
.program-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: to-rem(16);
  border-radius: var(--border-radius-x4);
  background-color: var(--base-white);

  &__spec {
    margin-bottom: to-rem(16);
    font-style: italic;
    font-weight: 300;
    font-size: to-rem(12);
    line-height: to-rem(20);

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: 157%;
    }

    span {
      font-weight: 500;
      color: var(--base-blue);
    }
  }

  &__breadcrumbs {
    position: relative;
    display: block;
    margin-bottom: to-rem(8);
  }

  &__breadcrumb {
    font-style: italic;
    font-weight: 300;
    display: inline-block;
    font-size: to-rem(12);
    line-height: to-rem(20);

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }

    &:not(:first-child) {
      margin-left: to-rem(4);

      &::before {
        content: '/ ';
      }
    }

    &.active {
      font-weight: 500;
      color: var(--base-blue);
    }
  }

  &__chips {
    display: flex;
    width: max-content;
    margin-top: auto;
    gap: to-rem(4);
    flex-direction: column;
    font-size: to-rem(14);
    line-height: to-rem(22);

    &.large {
      flex: 1 1 100%;
    }

    &-wrapper {
      margin-top: auto;
      position: relative;
      display: grid;
      grid-template-columns: 1fr 1fr;
      max-width: to-rem(590);
      gap: to-rem(16) to-rem(24);
    }

    &-item {
      font-weight: 600;
      font-size: to-rem(16);
      line-height: to-rem(24);
    }
  }

  &__name {
    margin-bottom: to-rem(24);
    font-weight: 600;
    font-size: to-rem(18);
    line-height: to-rem(24);
  }

  &__tags {
    display: flex;
    gap: to-rem(8);
    flex-wrap: wrap;
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }
  }

  &__tag {
    background-color: var(--base-gray-20);
    border-radius: var(--border-radius-x1);
    font-weight: 500;
    font-size: to-rem(12);
    line-height: to-rem(16);
    padding: to-rem(5) to-rem(8);
  }

  &__action {
    margin-top: to-rem(24);
  }
}
</style>
