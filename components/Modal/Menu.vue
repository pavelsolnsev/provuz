<template>
  <div class="modal-menu">
    <div class="modal-menu__container">
      <nav class="modal-menu__nav">
        <NuxtLink
          v-for="item in siteRoutes"
          :key="item.link"
          :to="{ path: `/${item.link}/` }"
          :prefetch="false"
          class="modal-menu__nav-link"
          :class="{
            active: storeIndex.path === item.link
          }"
          >{{ item.name }}</NuxtLink
        >
      </nav>
      <ul class="modal-menu__list modal-menu__list--colored">
        <li
          v-for="item in routes"
          :key="item.name"
          class="modal-menu__list-item"
          @click="handleAction(item?.key || 'close')"
        >
          <div v-if="['auth', 'logout'].includes(item.key) && authStore.isAuth" class="modal-menu__link auth">
            <ProfileUserPopup is-hide-logo />
          </div>
          <NuxtLink v-else :to="item.link" class="modal-menu__link" :class="{ 'modal-menu__link--icon': item.icon }">
            <component :is="item.icon" class="modal-menu__icon" /> <span>{{ item.name }}</span>
          </NuxtLink>
        </li>
      </ul>

      <ul class="modal-menu__list">
        <li
          v-for="item in routesLinks"
          :key="item.name"
          class="modal-menu__list-item"
          @click="handleAction(item?.key || 'close')"
        >
          <div v-if="['auth', 'logout'].includes(item.key) && authStore.isAuth" class="modal-menu__link auth">
            <ProfileUserPopup is-hide-logo />
          </div>
          <NuxtLink v-else :to="item.link" class="modal-menu__link" :class="{ 'modal-menu__link--icon': item.icon }">
            <component :is="item.icon" class="modal-menu__icon" /> <span>{{ item.name }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import IconLogin from '~/components/_icons/IconLogin.vue';
import IconFavorite from '~/components/_icons/IconFavorite.vue';
import IconCompare from '~/components/_icons/IconCompare.vue';

const props = defineProps({
  specPath: {
    type: String,
    default: null
  },
  specEgePath: {
    type: String,
    default: null
  },
  openDoorsPath: {
    type: String,
    default: null
  },
  openEgePath: {
    type: String,
    default: null
  }
});
const route = useRoute();
const emit = defineEmits('action');
const storeIndex = useIndexStore();
const authStore = useAuthStore();

const accountKey = authStore.isAuth ? 'logout' : 'auth';

const siteRoutes = [
  {
    name: 'Вузы',
    link: 'vuz'
  },
  {
    name: 'Колледжи',
    link: 'ssuz'
  }
];

const routes = computed(() =>
  [
    {
      name: 'Войти в аккаунт',
      key: accountKey,
      icon: 'IconLogin',
      visible: true
    },
    {
      name: 'Избранное',
      key: '',
      icon: 'IconFavorite',
      visible: false
    },
    {
      name: 'Сравнить',
      key: '',
      icon: 'IconCompare',
      visible: false
    }
  ].filter((i) => i.visible)
);

const routesLinks = computed(() =>
  [
    {
      name: 'Вузы по ЕГЭ',
      link: props.openEgePath,
      visible: storeIndex.path === 'vuz'
    },
    {
      name: 'Дни открытых дверей',
      link: props.openDoorsPath,
      visible: storeIndex.path === 'vuz' || storeIndex.path === 'ssuz'
    },
    {
      name: 'Специальности',
      link: props.specPath,
      visible: storeIndex.path === 'vuz' || storeIndex.path === 'ssuz'
    },
    {
      name: 'Специальности по ЕГЭ',
      link: props.specEgePath,
      visible: storeIndex.path === 'vuz'
    },
    {
      name: 'Вузы дистанционно',
      link: '/vuz/?form=dist',
      visible: storeIndex.path !== 'vuz' && storeIndex.path !== 'ssuz'
    },
    {
      name: 'Колледжи дистанционно',
      link: '/ssuz/?form=dist',
      visible: storeIndex.path !== 'vuz' && storeIndex.path !== 'ssuz'
    }
  ].filter((i) => i.visible)
);

const handleAction = (action) => {
  emit('action', action);
};

watch(
  () => route.path,
  (newPath, oldPath) => {
    if (newPath !== oldPath) {
      handleAction('close');
    }
  }
);
</script>

<style lang="scss" scoped>
.modal-menu {
  top: to-rem(56);
  position: fixed;
  height: 100%;
  width: 100%;
  z-index: 100;
  background-color: var(--base-white);

  &__selection {
    padding: to-rem(16) to-rem(30);
    border-top: to-rem(1) solid var(--base-gray-20);
    border-bottom: to-rem(1) solid var(--base-gray-20);
  }

  &__container {
    padding: to-rem(16);
  }

  &__list {
    margin-bottom: to-rem(10);
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
    border-radius: var(--border-radius-x2);
    padding: to-rem(12) to-rem(8);

    &--colored {
      background-color: rgba(#3c82f6, 0.16);
    }
  }

  &__link {
    color: var(--base-gray-80);
    display: block;
    font-size: to-rem(14);
    line-height: to-rem(22);
    border-radius: var(--border-radius-x2);
    display: flex;
    align-items: center;
    cursor: pointer;

    &--icon {
      color: var(--base-black);
    }

    &.auth {
      color: unset;
      flex-direction: column;
      align-items: flex-start;
      cursor: auto;
    }
  }

  &__icon {
    width: to-rem(22);
    height: to-rem(22);
    margin-right: to-rem(12);
    justify-content: flex-start;
  }

  &__promo {
    &-wrapper {
      display: flex;
      align-items: center;
      gap: to-rem(16);
    }

    &-sublink {
      display: flex;
      align-items: center;
      gap: to-rem(2);
      opacity: 0.5;
      font-size: to-rem(10);
      line-height: to-rem(14);

      svg path {
        fill: var(--base-blue);
      }
    }
  }

  &__nav {
    gap: to-rem(8);
    display: flex;
    margin-bottom: to-rem(10);

    @media (min-width: 600px) {
      display: none;
    }

    &-link {
      text-align: center;
      width: 50%;
      border-radius: var(--border-radius-x1);
      font-size: to-rem(14);
      line-height: to-rem(44);
      color: var(--base-black);
      background-color: var(--base-gray-20);
      transition: all ease 0.4s;

      @media (min-width: 1024px) {
        width: to-rem(109);
        line-height: to-rem(44);
      }

      &:hover {
        color: var(--base-white);
        background-color: var(--base-black);
      }
    }

    .router-link-active {
      color: var(--base-white);
      background-color: var(--base-black);
    }
  }
}
</style>
