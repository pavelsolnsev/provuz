<template>
  <div class="main-lend">
    <NuxtImg
      src="/images/main_lend.webp"
      height="252"
      width="458"
      alt="Робот с дипломом"
      class="main-lend__banner"
      loading="lazy"
    />

    <div class="main-lend__block">
      <swiper-container
        ref="containerRef"
        allow-touch-move="false"
        simulate-touch="false"
        mousewheel="false"
        keyboard="false"
        slides-per-view="auto"
        @swiperslidechange="slideChange"
      >
        <swiper-slide>
          <ATitle tag="h3" class="main-lend__title">Хочешь учиться за границей в российском вузе?</ATitle>

          <p class="main-lend__description">Гос. диплом и аккредитация</p>

          <form class="main-lend__form">
            <AInput
              ref="input"
              v-model="inputData"
              v-maska="'+7 (###) ###-##-##'"
              name="phone"
              placeholder="Телефон"
              class="main-lend__input"
              @focus="focusInput"
              @input="changeInput"
            />

            <AButton
              variant="secondary"
              :disabled="inputData?.length !== 18 || !isApprove"
              class="main-lend__button"
              @click="sendForm"
              >Подобрать</AButton
            >
          </form>

          <ACheckbox
            v-model="isApprove"
            class="main-lend__checkbox"
            label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
          />
        </swiper-slide>
        <client-only>
          <swiper-slide>
            <template v-if="isRateLimited">
              <div class="main-lend__thanks">Лимит исчерпан.</div>
              <p class="main-lend__thanks-desc">Попробуйте оставить заявку завтра.</p>
            </template>
            <template v-else>
              <div class="main-lend__thanks">Спасибо!</div>
              <p class="main-lend__thanks-desc">Твоя заявка отправлена.</p>
              <p class="main-lend__thanks-desc">Мы позвоним в ближайшее время.</p>
            </template>
          </swiper-slide>
        </client-only>
      </swiper-container>

      <IconGerb class="main-lend__icon" />
    </div>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AInput from '~/components/_ui/a-input.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiPostLeads } from '@/composables/api/';
import IconGerb from '~/components/_icons/IconGerb.vue';
import { useTimeoutFn } from '@vueuse/core';

const indexStore = useIndexStore();
const { mutateAsync: postLeads } = useApiPostLeads();

const inputData = ref(null);
const isApprove = ref(false);
const isRateLimited = ref(false);

const currentSlideIndex = ref(0);
const containerRef = ref(null);
const swiper = useSwiper(containerRef);
const DEFAULT_INPUT = '+7 (';

const { start: startReset } = useTimeoutFn(
  () => {
    swiper.prev();
    inputData.value = null;
    isApprove.value = false;
    isRateLimited.value = false;
  },
  4000,
  { immediate: false }
);

const slideChange = () => {
  const { activeIndex } = swiper.instance.value;
  currentSlideIndex.value = activeIndex;
};

const focusInput = (value) => {
  if (value && !inputData.value) {
    inputData.value = DEFAULT_INPUT;
  }
  if (!value && inputData.value === DEFAULT_INPUT) {
    inputData.value = null;
  }
};

const changeInput = (value) => {
  if (value.length < 4) {
    inputData.value = DEFAULT_INPUT;
  }
};

const sendForm = async () => {
  const device = useCookie('viewport');
  const locationName = indexStore.city?.name || indexStore.subject?.name;

  const body = {
    phone: inputData.value,
    entity_type: 'HomePage',
    cid: indexStore.cid,
    url: window.location.href,
    device: device.value
  };
  const params = {
    land: 'portfolio_demo',
    utm_term: 'abroad',
    utm_source: 'portfolio_demo_seo',
    city: locationName
  };

  const data = await postLeads({ params, body });

  // Глобальная цель при успешной отправке лида
  if (data?.statusCode !== 429) {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');
  }

  isRateLimited.value = data?.statusCode === 429;
  swiper.next();
  startReset();
};
</script>

<style lang="scss">
.main-lend {
  overflow: hidden;
  display: flex;
  gap: to-rem(24);

  @media (min-width: 1024px) {
    align-items: stretch;
  }

  &__banner {
    display: none;
    @media (min-width: 1024px) {
      display: block;
      object-fit: cover;
      object-position: to-rem(-30) center;
      border-radius: var(--border-radius-x4);
      width: 50%;
      flex-shrink: 0;
      align-self: stretch;
    }

    @media (min-width: 1280px) {
      object-fit: cover;
      object-position: center;
    }
  }

  &__block {
    position: relative;
    flex: 1;
    min-width: 0;
    overflow: hidden;
    border-radius: var(--border-radius-x4);
    background-color: var(--base-blue);
    color: var(--base-white);
    padding: to-rem(12);
    @media (min-width: 768px) {
      background-color: var(--base-white);
      color: var(--color-text-primary);
    }
  }

  .swiper {
    width: 100%;
    overflow: hidden;
  }

  swiper-slide {
    width: 100% !important;
  }

  &__title {
    position: relative;
    z-index: 1;
    margin-bottom: to-rem(16);
  }

  &__description {
    position: relative;
    z-index: 1;
    font-weight: 700;
    color: var(--base-white);
    font-size: to-rem(14);
    line-height: to-rem(20);
    margin-bottom: to-rem(16);

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
      color: var(--base-gray-80);
    }
  }

  &__form {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
    margin-bottom: to-rem(12);

    @media (min-width: 768px) {
      flex-direction: row;
    }
  }

  &__input {
    flex: 1;
    width: 100%;
  }

  &__button {
    @media (min-width: 768px) {
      flex: 1;
    }

    &.disabled {
      background-color: var(--base-gray-20);
    }
  }

  &__checkbox.a-checkbox {
    padding: 0;
    max-width: to-rem(525);
    align-items: flex-start;
    color: var(--base-white);

    @media (min-width: 768px) {
      color: var(--color-text-primary);
    }
  }

  &__icon {
    position: absolute;
    opacity: 25%;
    top: to-rem(9);
    right: to-rem(9);

    @media (min-width: 768px) {
      width: to-rem(160);
      height: to-rem(160);
      top: 0;
      right: to-rem(-9);
    }

    path {
      fill: var(--base-gray-40);
    }
  }

  &__thanks {
    font-weight: 700;
    font-size: to-rem(32);
    line-height: to-rem(38);

    &-desc {
      font-size: to-rem(14);
      line-height: to-rem(22);
      font-weight: 500;
      color: var(--color-white);
      @media (min-width: 768px) {
        color: var(--base-gray-80);
      }
    }
  }
}
</style>
