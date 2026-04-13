<template>
  <div v-if="isOpen" class="popup-wrapper" @click="handleClose(false)">
    <dialog :class="popupClass" class="popup" :open="isOpen" @click.stop>
      <button class="popup__close" @click="handleClose">
        <IconSmallClose v-if="closeSize === 'small'" />
        <IconClose v-else />
      </button>
      <slot />
    </dialog>
  </div>
</template>

<script setup>
import IconClose from '~/components/_icons/IconClose.vue';
import IconSmallClose from '~/components/_icons/IconSmallClose.vue';

const emit = defineEmits(['close']);
const router = useRouter();
const props = defineProps({
  open: {
    type: Boolean,
    default: false,
    required: true
  },
  popupClass: {
    type: String,
    default: null
  },
  isHideOutside: {
    type: Boolean,
    default: false
  },
  searchable: {
    type: Boolean,
    default: false
  },
  closeSize: {
    type: String,
    default: 'middle',
    validator(value) {
      return ['middle', 'small'].indexOf(value) !== -1;
    }
  }
});

const isOpen = ref(props.open);

watch(
  () => props.open,
  (newValue) => {
    isOpen.value = newValue;
  },
  {
    immediate: true
  }
);

const handleClose = (hideOutside = true) => {
  if (!hideOutside && props.isHideOutside) {
    return;
  }

  isOpen.value = false;
  emit('close');
};

onMounted(() => {
  document.documentElement.style.overflow = 'hidden';

  router.afterEach((to, from) => {
    if (from.name !== to.name) {
      handleClose();
    }
  });
});

onBeforeUnmount(() => {
  document.documentElement.style.overflow = null;
});
</script>

<style lang="scss">
.popup {
  position: fixed;
  top: to-rem(40);
  right: to-rem(64);
  left: auto;
  padding: to-rem(16) to-rem(20);
  border-radius: var(--border-radius-x4);
  background-color: var(--base-white);
  border: none;
  z-index: 11;

  &-wrapper {
    overflow: hidden;
    z-index: 999998;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    width: 100dvw;
    height: 100dvh;
    background-color: rgba(0, 0, 0, 0.4);
  }

  &__close {
    position: absolute;
    top: to-rem(8);
    right: to-rem(8);
    border: none;
    background-color: var(--base-gray-20);
    border-radius: to-rem(100);
    padding: to-rem(8);
    cursor: pointer;
    transition: background 0.4s ease-in-out;

    &:hover {
      background-color: var(--base-gray-10);
    }
  }
}
</style>
