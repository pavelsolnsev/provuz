<template>
  <div v-show="isOpen" class="popup-searchable" @click="handleClose(false)">
    <dialog :class="popupClass" class="popup-searchable__dialog" @click.stop>
      <button class="popup-searchable__close" @click="handleClose">
        <IconClose />
      </button>
      <slot />
    </dialog>
  </div>
</template>

<script setup>
import IconClose from '~/components/_icons/IconClose.vue';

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
  }
});

const isOpen = ref(props.open || false);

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
.popup-searchable {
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

  &__dialog {
    position: fixed;
    top: to-rem(40);
    right: to-rem(64);
    left: auto;
    padding: to-rem(16) to-rem(20);
    border-radius: var(--border-radius-x4);
    background-color: var(--base-white);
    border: none;
    z-index: 11;
  }

  &__close {
    position: absolute;
    top: to-rem(12);
    right: to-rem(12);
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
