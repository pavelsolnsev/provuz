<template>
  <button class="a-details" @click.stop="handleOpen">
    <p class="a-details__title">{{ props.label }} <IconArrowDown :class="{ rotate: isOpen }" /></p>
    <div class="a-details__content" :class="{ 'is-open': isOpen }">
      <div style="min-height: 0">
        <slot />
      </div>
    </div>
  </button>
</template>

<script setup>
import IconArrowDown from '~/components/_icons/IconArrowDown.vue';

const emit = defineEmits(['handleOpen']);
const props = defineProps({
  label: {
    type: String,
    default: 'Тут summary'
  },
  isOpen: {
    type: Boolean,
    default: false
  },
  class: {
    type: [String, Object],
    default: null
  }
});
const isOpen = ref(props.isOpen);

const handleOpen = () => {
  isOpen.value = !isOpen.value;
  emit('handleOpen', isOpen.value);
};

watch(
  () => props.isOpen,
  (v) => {
    if (v !== undefined) {
      isOpen.value = v;
    }
  }
);
</script>

<style lang="scss">
.a-details {
  position: relative;
  z-index: 1;
  background-color: var(--base-white);
  border-radius: var(--border-radius-x2);
  border: none;
  padding: to-rem(18) to-rem(16);
  cursor: pointer;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.7;

    &:has(.a-details__content.is-open) {
      opacity: inherit;
    }
  }

  &__title {
    text-align: start;
    display: flex;
    justify-content: space-between;
    font-size: to-rem(14);
    line-height: to-rem(22);
    font-weight: 500;

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
    }

    svg {
      width: to-rem(20);
      height: to-rem(20);
      transition: transform 0.3s ease;

      &.rotate {
        transform: rotate(180deg);
      }

      path {
        fill: var(--base-black);
      }
    }
  }

  &__content {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 0.4s ease, margin 0.3s ease;

    &.is-open {
      grid-template-rows: 1fr;
      opacity: 1;
      margin-top: to-rem(16);
    }
  }
}
</style>
