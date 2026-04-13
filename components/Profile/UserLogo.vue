<template>
  <button
    class="user-icon"
    :style="{
      cursor: !isOpenPopup ? 'pointer' : null
    }"
    @click="isOpenPopup = true"
  >
    <div class="user-icon__icon">
      <IconUser class="user-icon__icon-svg" />
      <span class="user-icon__text">Профиль</span>
    </div>
    <div v-if="isOpenPopup" ref="target" class="user-icon__popup">
      <UserPopup />
    </div>
  </button>
</template>

<script setup>
import { onClickOutside } from '@vueuse/core';
import IconUser from '~/components/_icons/IconUser.vue';
import UserPopup from '~/components/Profile/UserPopup.vue';

const isOpenPopup = ref(false);
const router = useRouter();
const target = ref(null);

onClickOutside(target, () => (isOpenPopup.value = false));

router.afterEach((to, from) => {
  if (from.path !== to.path && isOpenPopup.value) {
    isOpenPopup.value = false;
  }
});
</script>

<style lang="scss">
.user-icon {
  position: relative;
  border: none;
  background-color: var(--base-white);
  z-index: 2;

  &.left {
    margin-left: to-rem(24);
  }

  &__icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &-svg {
      width: to-rem(24);
      height: to-rem(24);
      overflow: hidden;
      border-radius: to-rem(24);
      margin-bottom: to-rem(4);
      flex-shrink: 0;
    }
  }

  &__popup {
    position: absolute;
    z-index: 1;
    width: to-rem(288);
    background-color: var(--base-white);
    right: to-rem(-2);
    top: to-rem(37);
    transform: translateY(to-rem(-50));
    padding: to-rem(12) to-rem(16);
    border-radius: var(--border-radius-x3);
    box-shadow: 0px 4px 24px 0px rgba(165, 165, 165, 0.25);
  }

  &__picture {
    width: to-rem(24);
    height: to-rem(24);
    margin-bottom: to-rem(4);
  }

  &__text {
    color: var(--base-gray-80);
    font-size: to-rem(12);
    line-height: to-rem(16);
  }
}
</style>
