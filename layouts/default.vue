<template>
  <div>
    <TheHeader />
    <SMain :class="{ 'has-quiz': hasQuiz }">
      <slot></slot>
      <div class="spacer"></div>
      <LazyAIСonsultant />
    </SMain>

    <div v-if="hasQuiz" class="global-quiz">
      <LazyMainBanner is-global class="global-quiz__banner l-default" />
    </div>
    <TheFooter />

    <ClientOnly>
      <Teleport to="body">
        <LazyModalLead v-if="modals.lend" hydrate-on-interaction :open="modals.lend" @close-lend="modals.lend = false" />
        <LazyModalAuth v-if="modals.auth" hydrate-on-interaction :open="modals.auth" @close-modal="modals.auth = false" />
        <LazyQuiz v-if="modals.quiz" hydrate-on-interaction :open="modals.quiz" @close="modals.quiz = false" />
      </Teleport>
    </ClientOnly>
  </div>
</template>

<script setup>
import SMain from '~/components/_ui/s-main.vue';
const route = useRoute();
const storeIndex = useIndexStore();
const authStore = useAuthStore();
const modals = shallowReactive({
  lend: false,
  auth: false,
  quiz: false
});

watch(
  () => storeIndex.isOpenLendModal,
  (v) => (v ? (modals.lend = true) : undefined)
);

watch(
  () => authStore.isOpenModal,
  (v) => (v ? (modals.auth = true) : undefined)
);

const EXCLUDE_GLOBAL_BANNER = ['index', 'profile-personal', 'profile-favorites', 'profile-comparison-list'];

const hasQuiz = computed(() => !EXCLUDE_GLOBAL_BANNER.includes(route.name));

useSeoMeta({
  title: 'Демо: каталог вузов и колледжей (портфолио)',
  description:
    'Демонстрационный фронтенд для портфолио. Контент и идентификация заказчика удалены или заменены.',
});
</script>

<style lang="scss">
.spacer {
  flex: 1 0 auto;
}

.global {
  &-banner {
    position: relative;
    height: to-rem(126);

    @media (min-width: 768px) {
      margin-top: 0;
      margin: to-rem(24) auto 0;
      height: to-rem(168);
    }

    @media (min-width: 1024px) {
      height: to-rem(168);
      margin: to-rem(24) auto 0;
    }
  }

  &-quiz {
    background-color: var(--base-blue);

    display: flex;
    justify-content: center;

    &__banner {
      position: relative;
      margin-inline: auto;

      &-grid {
        position: absolute;
        z-index: 1;
        width: 100%;
      }
    }
  }
}

.advert {
  display: flex;
  padding: 0;

  &__skeleton {
    overflow: hidden;
    margin-inline: to-rem(-16);
    height: to-rem(126);

    @media (min-width: 768px) {
      margin-inline: 0;
      height: to-rem(168);
      border-radius: var(--border-radius-x4);
    }
  }
}

.mobile-actions {
  z-index: 10;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: to-rem(4);

  @media (min-width: 1024px) {
    display: none;
  }
}
</style>
