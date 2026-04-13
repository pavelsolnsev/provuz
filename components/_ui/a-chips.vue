<template>
  <ul v-if="data?.length" class="chips">
    <li v-for="item in data.filter((d) => d)" :key="item.slug">
      <button
        class="chips__item"
        :class="{ disabled: item.disabled, active: item.active, ...classes }"
        :tabindex="item.disabled || isHideRemove ? -1 : 0"
        @click="emit('click-item', item)"
      >
        <div v-if="!item.disabled && !isHideRemove"><IconCross /></div>
        <span>{{ item.name }}</span>
      </button>
    </li>
    <li v-if="!isHideClear">
      <button class="chips__item clear" @click="emit('clear')">
        <IconCross />
        Сбросить
      </button>
    </li>
  </ul>
</template>

<script setup>
import IconCross from '~/components/_icons/IconCross.vue';

const emit = defineEmits(['click-item', 'clear']);
const props = defineProps({
  /**
   * @example
   * [{ id: 1, name: 'Название', disable: false }]
   */
  data: {
    type: Array,
    default: () => {
      return [];
    },
    required: true
  },
  isHideClear: {
    type: Boolean,
    default: false
  },
  isHideRemove: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'small'
  }
});

const classes = computed(() => ({
  [props.size]: props.size
}));
</script>

<style lang="scss">
.chips {
  --background-color: var(--base-white);
  --background-color-hover: var(--base-blue-hover);

  display: flex;
  flex-wrap: wrap;
  gap: to-rem(8);

  &__item {
    display: flex;
    font-size: to-rem(12);
    line-height: to-rem(20);
    align-items: center;
    font-weight: 500;
    gap: to-rem(4);
    border-radius: to-rem(100);
    padding: to-rem(3) to-rem(10);
    background-color: var(--background-color);
    transition: background 0.4s ease-in-out, color 0.4s ease;
    color: var(--base-black);
    cursor: pointer;
    border: none;
    outline: to-rem(1) solid #d5e0ea;
    max-width: to-rem(280);

    @media (min-width: 768px) {
      max-width: initial;
    }

    span {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;

      @media (min-width: 768px) {
        text-overflow: initial;
      }
    }

    svg path {
      width: to-rem(16);
      transition: stroke 0.4s ease;
    }

    &:hover {
      background-color: var(--base-gray-20);
    }

    &.disabled {
      color: var(--base-gray-40);
      background-color: var(--base-gray-10);
      pointer-events: none;
    }

    &.clear {
      padding: to-rem(5) to-rem(10);
      background-color: var(--base-black);
      color: var(--base-white);
      outline: to-rem(1) solid var(--base-black);

      &:hover {
        outline: to-rem(1) solid var(--background-color-hover);
        background-color: var(--background-color-hover);

        svg path {
          stroke: var(--base-white);
        }
      }

      svg path {
        stroke: var(--base-white);
      }
    }

    &.large {
      padding: to-rem(8) to-rem(12);
      background-color: var(--base-gray-20);
    }

    &.active {
      background-color: var(--base-blue);
      color: var(--base-white);
    }
  }

  &__button {
    background-color: transparent;
    border: none;
    cursor: pointer;
  }
}
</style>
