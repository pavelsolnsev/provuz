<template>
  <div class="promo-mini">
    <div class="promo-mini__content" @click="handleCardClick">
      <div class="promo-mini__header">
        <div class="promo-mini__header-content">
          <div v-if="props.data?.image?.url" class="promo-mini__picture">
            <NuxtImg
              :src="props.data?.image.url"
              :alt="props.data?.name"
              loading="lazy"
              class="promo-mini__logo-image"
            />
          </div>
          <div class="promo-mini__about">
            <span class="promo-mini__title">{{ props.data?.title }}</span>
          </div>
        </div>
        <AButton class="promo-mini__button promo-mini__button--desktop" label="Подобрать" variant="n-primary" />
      </div>
      <div
        :class="{
          readonly: props.data?.click_action === null
        }"
        class="promo-mini__description-link"
      >
        <p class="promo-mini__description">{{ props.data?.description }}</p>
      </div>
      <div class="promo-mini__footer">
        <AButton class="promo-mini__button promo-mini__button--mobile" label="Подобрать" variant="n-primary" />
      </div>
    </div>

    <NuxtLink
      class="promo-mini__marker"
      :to="{ name: 'ads', query: { advertiser: props.data?.advertiser?.id } }"
      @click.stop
    >
      Реклама</NuxtLink
    >

    <ClientOnly>
      <Teleport to="body">
        <ModalPromo v-if="showPromoModal" :promo="promoData" :open="showPromoModal" @close="showPromoModal = false" />
      </Teleport>
    </ClientOnly>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ModalPromo from '~/components/Modal/Promo.vue';
import { navigateTo } from '#app';

const storeIndex = useIndexStore();

const props = defineProps({
  position: {
    type: String,
    default: null
  },
  reachGoal: {
    type: String,
    default: null
  },
  reachGoalSuccess: {
    type: String,
    default: null
  },
  type: {
    type: String,
    default: ''
  },
  data: {
    type: Object,
    default: () => {
      return {};
    }
  }
});

const showPromoModal = ref(false);
const promoData = ref(null);

const yandexMetrika = () => {
  if (props.reachGoal) {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', props.reachGoal);
  }
};

const sendClick = async () => {
  await $fetch('/api/clicks', {
    method: 'POST',
    params: {
      entity_type: 'Promo',
      entity_id: props.data?.id,
      cid: storeIndex?.cid
    }
  });
};

const handleCardClick = async (event) => {
  //  Пропускаем, если клик произошел на ссылке "Реклама" или кнопках
  if (event.target.closest('.promo-mini__marker')) {
    return;
  }

  await sendClick();
  yandexMetrika();

  // Обработка навигации на основе click_action (3 сценария: internal_link, external_link, popup)
  if (props.data?.click_action === 'internal_link') {
    // Внутренний переход
    await navigateTo({ name: 'ads', query: { advertiser: props.data?.advertiser?.id } });
  } else if (props.data?.click_action === 'external_link') {
    // Внешняя ссылка в новом окне
    if (props.data?.url) {
      window.open(props.data.url, '_blank');
    }
  } else {
    // Показ попапа
    promoData.value = props.data;
    showPromoModal.value = true;
  }
};
</script>

<style lang="scss">
.promo-mini {
  position: relative;
  background-color: var(--base-white);
  border-radius: var(--border-radius-x2);
  padding: to-rem(12) to-rem(16);
  border: to-rem(1) solid var(--base-blue);
  box-shadow: 0 0 24px 0 rgba(207, 207, 207, 0.25);

  &__content {
    display: flex;
    flex-direction: column;
    gap: to-rem(24);
    cursor: pointer;
  }

  &__header {
    display: flex;
    align-items: flex-start;
    gap: to-rem(12);

    @media (min-width: 768px) {
      align-items: center;
    }
  }

  &__header-content {
    display: flex;
    align-items: center;
    gap: to-rem(12);
    flex: 1;
    margin-right: to-rem(30);
  }

  @media (min-width: 768px) {
    margin-right: 0;
  }

  &__about {
    flex: 1;
    display: flex;
    align-items: center;
  }

  &__title {
    color: var(--base-black);
    font-size: to-rem(16);
    font-weight: 700;
    line-height: to-rem(22);
    display: block;

    @media (min-width: 768px) {
      font-size: to-rem(18);
    }
  }

  &__description-link {
    cursor: pointer;
    text-decoration: none;
    color: inherit;

    &.readonly {
      pointer-events: none;
    }
  }

  &__description {
    font-size: to-rem(12);
    line-height: to-rem(18);
    margin: 0 0 to-rem(4) 0;
    cursor: pointer;

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__button {
    width: to-rem(171);

    &--desktop {
      @media (max-width: 767px) {
        display: none !important;
      }
    }

    &--mobile {
      @media (min-width: 768px) {
        display: none !important;
      }

      width: 100%;
    }
  }

  &__footer {
    @media (min-width: 768px) {
      display: none;
    }
  }

  &__marker {
    position: absolute;
    top: to-rem(4);
    right: to-rem(8);
    color: var(--base-gray-40);
    font-size: to-rem(10);
    line-height: to-rem(14);

    @media (min-width: 768px) {
      top: auto;
      bottom: to-rem(8);
      right: to-rem(16);
      font-size: to-rem(12);
    }
  }

  &__picture {
    width: to-rem(40);
    height: to-rem(40);
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: to-rem(48);
      height: to-rem(48);
    }
  }

  &__logo-image {
    width: 100%;
    height: 100%;
    border-radius: to-rem(4);
    display: block;
  }
}
</style>
