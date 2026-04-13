<template>
  <header class="user-popup__header">
    <span class="user-popup__name">{{ user?.name || user?.phone || user?.email }}</span>

    <button v-if="!isHideLogo" class="user-popup__icon">
      <NuxtImg src="/images/user_icon.webp" alt="Иконка пользователя" loading="lazy" />
    </button>
  </header>

  <ul class="user-popup__links">
    <li>
      <NuxtLink :to="{ name: 'profile-personal' }" class="user-popup__links-item" :prefetch="false">
        <IconProfile />
        Мой аккаунт
      </NuxtLink>
    </li>
    <li>
      <NuxtLink :to="{ name: 'profile-favorites' }" class="user-popup__links-item" :prefetch="false">
        <IconHeart />
        Избранное
      </NuxtLink>
    </li>
    <li>
      <NuxtLink :to="{ name: 'profile-comparison-list' }" class="user-popup__links-item" :prefetch="false">
        <IconComparison />
        Списки сравнения
      </NuxtLink>
    </li>
  </ul>

  <button class="user-popup__logout" @click="logout">Выйти из аккаунта</button>
</template>

<script setup>
import IconProfile from '~/components/_icons/IconProfile.vue';
import IconHeart from '~/components/_icons/IconHeart.vue';
import IconComparison from '~/components/_icons/IconComparison.vue';

defineProps({
  isHideLogo: {
    type: Boolean,
    default: false
  }
});
const { clearToken } = useToken();
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);
const queryClient = useQueryClient();

const logout = async () => {
  clearToken();
  authStore.user = null;
  queryClient.clear();
  await navigateTo('/');
  nextTick();
};
</script>

<style lang="scss">
.user-popup {
  position: relative;
  border: none;
  background-color: var(--base-white);
  z-index: 2;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: to-rem(12);
    margin-bottom: to-rem(12);
    border-bottom: to-rem(1) solid var(--base-gray-20);
    width: 100%;
  }

  &__name {
    font-weight: 600;
    font-size: to-rem(14);
    line-height: to-rem(22);
  }

  &__icon {
    border: none;
    background-color: transparent;
    padding: 0;
    cursor: default;

    img {
      width: to-rem(24);
      height: to-rem(24);
    }
  }

  &__links {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);
    padding-bottom: to-rem(12);
    margin-bottom: to-rem(12);
    border-bottom: to-rem(1) solid var(--base-gray-20);
    width: 100%;

    &-item {
      display: flex;
      align-items: center;
      gap: to-rem(8);
      font-size: to-rem(12);
      line-height: to-rem(16);
      font-weight: 500;
      color: var(--base-gray-80);

      @media (min-width: 1024px) {
        font-size: to-rem(14);
        line-height: to-rem(22);
      }
    }
  }

  &__logout {
    z-index: 2;
    cursor: pointer;
    background-color: transparent;
    border: none;
    font-size: to-rem(12);
    line-height: to-rem(16);
    color: var(--base-gray-80);
    font-weight: 500;
    float: left;

    @media (min-width: 1024px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }
}
</style>
