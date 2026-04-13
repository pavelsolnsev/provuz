<template>
  <nav
    v-if="items?.length"
    class="a-navigation"
    :class="{
      'left-gradient': showLeftArrow,
      'right-gradient': showRightArrow
    }"
  >
    <button v-if="showLeftArrow" class="a-navigation__arrow a-navigation__arrow--left" @click="scrollLeft">
      <IconNavArrow />
    </button>

    <div ref="scrollContainer" class="a-navigation__container">
      <div v-for="item in items" :key="item" class="a-navigation__item">
        <NuxtLink
          v-if="item.link"
          :to="item.link"
          class="a-navigation__link"
          :class="{
            'a-navigation__link--active': route.path.split('/').includes(item.name) || route.name === item.name
          }"
          @click="storeIndex.navigateItem = item"
        >
          {{ item.title }}
        </NuxtLink>
        <button
          v-else
          class="a-navigation__link a-navigation__button"
          :class="{
            'a-navigation__link--active': modelValue === item.slug
          }"
          @click="emit('update:modelValue', item.slug)"
        >
          {{ item.title }}
        </button>
      </div>
    </div>

    <button v-if="showRightArrow" class="a-navigation__arrow a-navigation__arrow--right" @click="scrollRight">
      <IconNavArrow />
    </button>
  </nav>
</template>

<script setup>
import IconNavArrow from '~/components/_icons/IconNavArrow.vue';

defineProps({
  items: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: [Object, String],
    default: () => ({})
  }
});

const emit = defineEmits(['update:modelValue']);
const storeIndex = useIndexStore();
const route = useRoute();

const scrollContainer = ref(null);
const showLeftArrow = ref(false);
const showRightArrow = ref(false);
const timeout = ref(null);

const checkScroll = () => {
  if (!scrollContainer.value) return;

  const container = scrollContainer.value;
  const scrollLeft = container.scrollLeft;
  const scrollWidth = container.scrollWidth;
  const clientWidth = container.clientWidth;

  showLeftArrow.value = scrollLeft > 0;
  showRightArrow.value = scrollLeft < scrollWidth - clientWidth - 1;
};

const scrollLeft = () => {
  if (scrollContainer.value) {
    scrollContainer.value.scrollBy({ left: -200, behavior: 'smooth' });
  }
};

const scrollRight = () => {
  if (scrollContainer.value) {
    scrollContainer.value.scrollBy({ left: 200, behavior: 'smooth' });
  }
};

const handleScroll = () => {
  checkScroll();
};

const handleResize = () => {
  checkScroll();
};

const handleTouchStart = (e) => {
  const touch = e.touches[0];
  startX.value = touch.clientX;
  startY.value = touch.clientY;
  isDragging.value = false;
};

const handleTouchMove = (e) => {
  if (!startX.value || !startY.value) return;

  const touch = e.touches[0];
  const diffX = touch.clientX - startX.value;
  const diffY = touch.clientY - startY.value;

  if (Math.abs(diffX) > Math.abs(diffY)) {
    if (e.cancelable) {
      e.preventDefault();
    }
    isDragging.value = true;

    if (scrollContainer.value) {
      scrollContainer.value.scrollLeft -= diffX;
      startX.value = touch.clientX;
    }
  }
};

const handleTouchEnd = () => {
  startX.value = null;
  startY.value = null;
  if (isDragging.value) {
    isDragging.value = false;
    checkScroll();
  }
};

const startX = ref(null);
const startY = ref(null);
const isDragging = ref(false);

onMounted(() => {
  if (scrollContainer.value) {
    scrollContainer.value.addEventListener('scroll', handleScroll);
    scrollContainer.value.addEventListener('touchstart', handleTouchStart);
    scrollContainer.value.addEventListener('touchmove', handleTouchMove, { passive: false });
    scrollContainer.value.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('resize', handleResize);
    timeout.value = setTimeout(checkScroll, 100);

    const activeEl = scrollContainer.value.querySelector('.router-link-active');

    if (activeEl) {
      activeEl.scrollIntoView({
        block: 'nearest',
        inline: 'center'
      });
    }
  }
});

onUnmounted(() => {
  if (scrollContainer.value) {
    scrollContainer.value.removeEventListener('scroll', handleScroll);
    scrollContainer.value.removeEventListener('touchstart', handleTouchStart);
    scrollContainer.value.removeEventListener('touchmove', handleTouchMove);
    scrollContainer.value.removeEventListener('touchend', handleTouchEnd);
    window.removeEventListener('resize', handleResize);
  }

  if (timeout.value) {
    clearTimeout(timeout.value);
  }
});
</script>

<style lang="scss">
.a-navigation {
  position: relative;
  overflow: hidden;

  &.left-gradient::before,
  &.right-gradient::after {
    content: '';
    position: absolute;
    top: 0;
    width: to-rem(158);
    height: 100%;
    z-index: 1;
    pointer-events: none;
  }

  &.left-gradient::before {
    left: 0;
    background-image: linear-gradient(-270deg, #f1f5f9 19.51%, rgba(241, 245, 249, 0) 100%);
  }

  &.right-gradient::after {
    right: 0;
    background-image: linear-gradient(270deg, #f1f5f9 19.51%, rgba(241, 245, 249, 0) 100%);
  }

  &__container {
    display: flex;
    gap: to-rem(32);
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    &:active {
      cursor: grabbing;
    }

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__arrow {
    position: absolute;
    top: 0;
    background-color: transparent;
    border: none;
    z-index: 2;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;

    &--left {
      left: 0;
      transform: rotate(180deg);
    }

    &--right {
      right: 0;
    }
  }

  &__link {
    display: block;
    text-wrap: nowrap;
    font-weight: 500;
    font-size: to-rem(16);
    line-height: 150%;
    position: relative;
    padding-bottom: 16px;
    user-select: none;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: to-rem(2);
      background-color: transparent;
    }

    &--active {
      color: var(--base-blue);

      &::after {
        background-color: var(--base-blue);
      }
    }

    &--button {
      background: none;
      border: none;
      cursor: pointer;
      font: inherit;
      color: inherit;
      padding: 0;
      text-align: left;
    }
  }

  &__item {
    flex-shrink: 0;
  }
}
</style>
