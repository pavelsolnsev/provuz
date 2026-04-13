<template>
  <button class="article-share" @click="isShowPopup = true">
    <IconShare />
    Поделиться
  </button>

  <JournalShareModal v-if="isShowPopup" :open="isShowPopup" @close="isShowPopup = false" />
</template>

<script setup>
import IconShare from '~/components/_icons/IconShare.vue';

const isShowPopup = ref(false);
</script>

<style lang="scss">
.article-share {
  display: flex;
  align-items: center;
  background-color: inherit;
  border: none;
  cursor: pointer;
  gap: to-rem(6);
  color: var(--base-gray-80);
  font-size: to-rem(12);
  line-height: to-rem(20);
  transition: color 0.3s ease;

  @media (min-width: 768px) {
    font-size: to-rem(14);
    line-height: to-rem(22);
  }

  svg path {
    transition: fill 0.3s ease;
    fill: var(--base-gray-80);
  }

  &:hover {
    color: var(--base-gray-40);

    svg path {
      fill: var(--base-gray-40);
    }
  }
}
</style>
