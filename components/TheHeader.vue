<template>
  <header class="header">
    <div class="header__topline l-default">
      <div class="header__left">
        <NuxtLink to="/" :prefetch="false" title="Перейти на главную" class="header__logo">
          <IconLogo class="header__logo" />
        </NuxtLink>

        <NuxtLink
          v-if="storeIndex.path === 'ssuz' || storeIndex.path === 'vuz'"
          class="header__link city city--mobile"
          @click="isShow.mobileCity = true"
        >
          <IconNavigation class="city-section__icon" />
          <span>{{ (storeIndex.city?.name || storeIndex.subject?.name) ?? 'Выбрать город' }}</span>
        </NuxtLink>
      </div>

      <nav class="header__nav">
        <NuxtLink
          v-for="item in routes"
          :key="item.link"
          :to="{ path: `/${item.link}/` }"
          :prefetch="false"
          class="header__nav-link"
          :class="{
            active: storeIndex.path === item.link
          }"
          >{{ item.name }}</NuxtLink
        >
      </nav>

      <div class="header__actions">
        <button class="header__action header__action-button" @click="isShow.search = true">
          <IconSearch class="header__action-logo" />
          <span class="header__action-text">Поиск</span>
        </button>
        <NuxtLink v-if="false" to="#" class="header__action header__action--mobile" @click.prevent>
          <IconFavorite class="header__action-logo" />
          <span class="header__action-text">Избранное</span>
        </NuxtLink>
        <NuxtLink v-if="false" to="#" class="header__action header__action--mobile" @click.prevent>
          <IconCompare class="header__action-logo" />
          <span class="header__action-text">Сравнение</span>
        </NuxtLink>
        <button
          v-if="!authStore.isAuth"
          class="header__action header__action-button header__action--mobile"
          @click="handleMenuAction('auth')"
        >
          <IconLogin class="header__action-logo" />
          <span class="header__action-text">Войти</span>
        </button>
        <UserLogo v-else class="header__action header__action--mobile" />
        <component
          :is="isShow.menu ? IconBurgerClose : IconBurger"
          class="header__menu"
          @click="isShow.menu = !isShow.menu"
        />
      </div>
    </div>
  </header>
  <div ref="target" class="bottomline header__bottomline">
    <div class="bottomline__container l-default">
      <div class="header__links">
        <template v-if="storeIndex.path === 'ssuz' || storeIndex.path === 'vuz'">
          <NuxtLink class="header__link city" @click="isShow.city = !isShow.city">
            <IconNavigation class="city-section__icon" />
            <span>{{ (storeIndex.city?.name || storeIndex.subject?.name) ?? 'Выбрать город' }}</span>
          </NuxtLink>
        </template>
        <template v-if="storeIndex.path === 'ssuz' || storeIndex.path === 'vuz'">
          <NuxtLink v-if="storeIndex.path !== 'ssuz'" :to="egePath" class="header__link">Вузы по ЕГЭ</NuxtLink>
          <NuxtLink v-if="storeIndex.path !== 'ssuz'" :to="specEgePath" class="header__link"
            >Специальности по ЕГЭ</NuxtLink
          >
          <NuxtLink :to="specPath" class="header__link">Специальности</NuxtLink>
          <NuxtLink :to="openPath" class="header__link">Дни открытых дверей</NuxtLink>
        </template>
        <template v-else>
          <NuxtLink to="/vuz/?form=dist" class="header__link">Вузы дистанционно</NuxtLink>
          <NuxtLink to="/ssuz/?form=dist" class="header__link">Колледжи дистанционно</NuxtLink>
        </template>
      </div>
      <div class="header__calls">
        <button class="header__link header__link-button pick-up" @click="handleShowQuiz">
          <span>Подобрать</span>
        </button>
        <a href="tel:+78005553535" class="header__link phone" @click="handleCall">
          <span>Позвонить</span>
        </a>
      </div>
    </div>
    <div class="bottomline__city-wrapper">
      <div class="bottomline__city l-default">
        <Transition name="slide-down">
          <LazyCityHeader v-if="isShow.city" :open="isShow.city" @close="isShow.city = false" />
        </Transition>
      </div>
    </div>
  </div>

  <LazyModalMenu
    v-if="isShow.menu"
    :spec-path="specPath"
    :spec-ege-path="specEgePath"
    :open-doors-path="openPath"
    :open-ege-path="egePath"
    @action="handleMenuAction"
  />

  <ClientOnly>
    <Teleport to="body">
      <LazyCityModal
        v-if="isShow.mobileCity && viewport.isLessThan('desktop')"
        :open="isShow.mobileCity"
        @close="isShow.mobileCity = false"
      />
      <LazyModalSearch v-if="isShow.search" :open="isShow.search" @close="isShow.search = false" />
      <LazyQuiz v-if="isShow.quiz" :open="isShow.quiz" @close="isShow.quiz = false" />

      <div class="calls">
        <NuxtLink class="pick-up calls__link" to="#" @click.prevent="handleShowQuiz">
          <span>Подобрать</span>
        </NuxtLink>
        <a href="tel:+78005553535" class="phone calls__link" @click="handleCall">
          <span>Позвонить</span>
        </a>
      </div>
    </Teleport>
  </ClientOnly>
</template>

<script setup>
import { onClickOutside } from '@vueuse/core';
import IconBurger from '~/components/_icons/IconBurger.vue';
import IconBurgerClose from '~/components/_icons/IconBurgerClose.vue';
import IconLogo from '~/components/_icons/IconLogo.vue';
import IconNavigation from '~/components/_icons/IconNavigation.vue';
import IconSearch from '~/components/_icons/IconSearch.vue';
import IconFavorite from '~/components/_icons/IconFavorite.vue';
import IconCompare from '~/components/_icons/IconCompare.vue';
import IconLogin from '~/components/_icons/IconLogin.vue';
import UserLogo from '~/components/Profile/UserLogo.vue';

const authStore = useAuthStore();
const storeIndex = useIndexStore();
const viewport = useViewport();

const routes = [
  {
    name: 'Вузы',
    link: 'vuz'
  },
  {
    name: 'Колледжи',
    link: 'ssuz'
  }
];

const generalPath = computed(() =>
  storeIndex.path === 'vuz' || storeIndex.path === 'ssuz'
    ? `/${storeIndex.path}${
        (storeIndex.city && !!Object.keys(storeIndex.city).length) || storeIndex.subject?.slug
          ? storeIndex.city && !!Object.keys(storeIndex.city).length
            ? '/city/' + storeIndex.city?.slug
            : '/region/' + storeIndex.subject?.slug
          : ''
      }/`
    : '/vuz/'
);
const specPath = computed(() => (generalPath.value ? generalPath.value + 'spec/' : '/vuz/spec/'));
const egePath = computed(() => (generalPath.value ? generalPath.value + 'ege/' : '/vuz/ege/'));
const specEgePath = computed(() => (generalPath.value ? generalPath.value + 'spec/ege' : '/vuz/spec/ege'));
const openPath = computed(() => (generalPath.value ? generalPath.value + 'opendoors/' : '/vuz/opendoors/'));

const isShow = shallowReactive({
  quiz: false,
  menu: false,
  search: false,
  city: false,
  mobileCity: false
});
const target = ref(null);

onClickOutside(target, () => (isShow.city = false));

const handleCall = () => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'phone_button');
};

const handleShowQuiz = () => {
  isShow.quiz = true;
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_start');
};

const handleMenuAction = (action) => {
  if (action === 'logout') {
    isShow.menu = false;
    return;
  }

  if (action === 'auth') {
    authStore.isOpenModal = true;
    authStore.modalSource = { form_type: 'header', organization_name: '', answers: '' };
    isShow.menu = false;
  }

  if (action === 'close') {
    isShow.menu = false;
    return;
  }
  isShow.menu = false;
  isShow[action] = !isShow[action];
};

watch(
  () => viewport.isGreaterOrEquals('desktop'),
  (newValue) => {
    if (newValue) isShow.menu = false;
  }
);
</script>

<style lang="scss" scoped>
.header {
  top: 0;
  left: 0;
  right: 0;
  z-index: 99;
  position: sticky;
  z-index: 999;
  background-color: var(--base-white);
  box-shadow: 0 4px 16px 0 rgba(205, 205, 205, 0.25);

  @media (min-width: 1024px) {
    position: fixed;
    box-shadow: none;
  }

  .hidden {
    display: none !important;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: to-rem(8);

    @media (min-width: 375px) {
      gap: to-rem(16);
    }
  }

  &__logo {
    display: block;
    width: to-rem(115);
    height: to-rem(20);
    max-width: to-rem(115);

    @media (min-width: 1024px) {
      max-width: 100%;
      width: to-rem(193);
      height: to-rem(34);
    }
  }

  &__topline {
    gap: to-rem(8);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: to-rem(16);
    padding-bottom: to-rem(16);

    @media (min-width: 375px) {
      gap: to-rem(16);
    }

    @media (min-width: 1024px) {
      gap: to-rem(40);
    }
  }

  &__bottomline {
    display: flex;
    flex-direction: column;
  }

  &__nav {
    gap: to-rem(8);
    display: none;

    @media (min-width: 600px) {
      display: flex;
    }

    &-link {
      text-align: center;
      width: to-rem(90);
      border-radius: var(--border-radius-x1);
      font-size: to-rem(14);
      line-height: to-rem(34);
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

    .active,
    .router-link-active {
      color: var(--base-white);
      background-color: var(--base-black);
    }
  }

  &__search {
    flex: 1;
    display: none;

    @media (min-width: 1280px) {
      display: flex;
    }
  }

  &__actions {
    gap: to-rem(8);
    display: flex;
    align-items: flex-end;

    @media (min-width: 1024px) {
      gap: to-rem(24);
    }
  }

  &__action {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &--mobile {
      display: none;

      @media (min-width: 1024px) {
        display: flex;
      }
    }

    &-logo {
      width: to-rem(24);
      height: to-rem(24);

      @media (min-width: 1024px) {
        margin-bottom: to-rem(4);
      }
    }

    &-text {
      color: var(--base-gray-80);
      font-size: to-rem(12);
      line-height: to-rem(16);
      display: none;

      @media (min-width: 1024px) {
        display: block;
      }
    }

    &-button {
      cursor: pointer;
      background-color: transparent;
      border: none;
      position: relative;
    }
  }

  &__links {
    display: flex;
    gap: to-rem(20);
  }

  &__link {
    font-size: to-rem(14);
    line-height: to-rem(22);

    &-icon {
      flex-shrink: 0;
    }

    &-button {
      cursor: pointer;
      background-color: transparent;
      border: none;
    }
  }

  &__calls {
    display: flex;
    gap: to-rem(20);
  }

  &__menu {
    @media (min-width: 1024px) {
      display: none;
    }
  }
}

.bottomline {
  position: relative;
  background-color: var(--base-white);
  display: none;
  margin-top: to-rem(76);
  padding-bottom: to-rem(12);
  justify-content: space-between;
  box-shadow: 2px 4px 16px 0 rgba(205, 205, 205, 0.25);

  @media (min-width: 1024px) {
    display: flex;
  }

  &__container {
    display: flex;
    justify-content: space-between;
  }

  &__city {
    &-wrapper {
      top: to-rem(22);
      position: absolute;
      background-color: var(--base-white);
      z-index: 10;
      width: 100%;
    }
  }
}

.calls {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: transparent;
  z-index: 999;
  display: flex;
  align-items: center;
  padding: to-rem(8) to-rem(16);
  gap: to-rem(8);

  @media (min-width: 1024px) {
    display: none;
  }

  &__link {
    justify-content: center;
    align-items: center;
    height: to-rem(40);
    width: 50%;
    border: 1px solid var(--base-white);
    border-radius: to-rem(8);
  }

  .pick-up {
    background-color: var(--base-orange);
    color: var(--base-white);
  }

  .phone {
    background-color: var(--base-blue);
    color: var(--base-white);
  }
}

.pick-up,
.phone {
  font-weight: 600;
  font-size: to-rem(16);
  display: flex;
  align-items: center;

  span {
    line-height: to-rem(24);
  }
}

.city {
  display: flex;
  align-items: center;
  gap: to-rem(8);
  cursor: pointer;

  &--mobile {
    display: flex;

    @media (min-width: 1024px) {
      display: none;
    }
  }

  span {
    display: inline-block;
    text-underline-offset: to-rem(5);
    text-decoration: underline to-rem(2) dashed;
  }
}

.pick-up {
  color: var(--base-orange);
}

.phone {
  color: var(--base-blue);
}
</style>
