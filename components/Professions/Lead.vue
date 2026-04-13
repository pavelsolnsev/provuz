<template>
  <div class="prof-lead">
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
        <ATitle tag="h2" class="prof-lead__title"> Подобрать специальность для профессии "{{ name }}" </ATitle>

        <form class="prof-lead__form">
          <AInput
            ref="input"
            v-model="inputData"
            v-maska="'+7 (###) ###-##-##'"
            name="phone"
            placeholder="Телефон"
            class="prof-lead__input"
            @focus="focusInput"
            @input="changeInput"
          />

          <AButton
            variant="secondary"
            :disabled="inputData?.length !== 18 || !isApprove"
            class="prof-lead__button"
            @click="sendForm"
            >Получить консультацию</AButton
          >
        </form>

        <ACheckbox
          v-model="isApprove"
          class="prof-lead__checkbox"
          label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
        />
      </swiper-slide>
      <client-only>
        <swiper-slide>
          <template v-if="isRateLimited">
            <div class="prof-lead__thanks">Лимит исчерпан.</div>
            <p class="prof-lead__thanks-desc">Попробуйте оставить заявку завтра.</p>
          </template>
          <template v-else>
            <div class="prof-lead__thanks">Спасибо!</div>
            <p class="prof-lead__thanks-desc">Твоя заявка отправлена.</p>
            <p class="prof-lead__thanks-desc">Мы позвоним в ближайшее время.</p>
          </template>
        </swiper-slide>
      </client-only>
    </swiper-container>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AInput from '~/components/_ui/a-input.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiPostLeads } from '@/composables/api/';
import { useTimeoutFn } from '@vueuse/core';

const props = defineProps({
  name: {
    type: String,
    default: null
  },
  title: {
    type: String,
    default: null
  },
  id: {
    type: Number,
    default: null
  }
});
const indexStore = useIndexStore();
const currentSlideIndex = ref(0);
const DEFAULT_INPUT = '+7 (';
const inputData = ref(null);
const isApprove = ref(false);
const isRateLimited = ref(false);
const containerRef = ref(null);
const swiper = useSwiper(containerRef);
const { mutateAsync: postLeads } = useApiPostLeads();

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
  if (value?.length < 4) {
    inputData.value = DEFAULT_INPUT;
  }
};

const sendForm = async () => {
  const device = useCookie('viewport');
  const locationName = indexStore.city?.name || indexStore.subject?.name;

  const body = {
    phone: inputData.value,
    entity_type: 'Profession',
    entity_id: props.id,
    cid: indexStore.cid,
    url: window.location.href,
    device: device.value,
    content: props.name
  };
  const params = {
    land: 'portfolio_demo',
    utm_term: 'profession',
    utm_source: 'portfolio_demo_seo',
    utm_campaign: '',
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

<style lang="scss" scoped>
.prof-lead {
  padding: to-rem(16);
  background-color: var(--base-blue);
  border-radius: var(--border-radius-x2);

  &__title {
    color: var(--base-white);
    margin-bottom: to-rem(24);
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
    margin-bottom: to-rem(12);

    @media (min-width: 768px) {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
  }

  &__input:deep(.a-input__container) {
    border-radius: var(--border-radius-x2);
  }

  &__checkbox {
    &:deep(.a-checkbox__box) {
      position: relative;
      top: to-rem(5);
      align-self: flex-start;
    }
    &:deep(.a-checkbox__switch) {
      border-color: var(--base-white) !important;
    }
    &:deep(.a-checkbox__label-text) {
      color: var(--base-gray-10);
    }
  }

  &__thanks {
    font-weight: 700;
    font-size: to-rem(32);
    line-height: to-rem(38);
    color: var(--base-white);

    &-desc {
      font-size: to-rem(16);
      line-height: to-rem(24);
      font-weight: 500;
      color: var(--base-white);
    }
  }
}
</style>
