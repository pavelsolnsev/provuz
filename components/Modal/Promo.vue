<template>
  <APopup :open="open" popup-class="promo-modal" close-size="small" @close="handleClose">
    <template v-if="isSent">
      <template v-if="isRateLimited">
        <ATitle tag="h2" class="promo-modal__title">Лимит исчерпан.</ATitle>
        <p class="promo-modal__description">Попробуйте оставить заявку завтра.</p>
      </template>
      <template v-else>
        <ATitle tag="h2" class="promo-modal__title">Спасибо!</ATitle>
        <p class="promo-modal__description">Твоя заявка отправлена.<br />Мы позвоним в ближайшее время.</p>
      </template>
    </template>
    <template v-else>
      <picture v-if="promo?.popup_logo" class="promo-modal__logo">
        <source :srcset="promo?.popup_logo?.url" type="image/webp" />
        <NuxtImg :src="promo?.popup_logo?.url" :alt="promo?.title" loading="lazy" class="promo-modal__logo-image"
      /></picture>

      <ATitle v-if="titleText" tag="h3" class="promo-modal__title">{{ titleText }}</ATitle>

      <form class="promo-modal__form">
        <AInput
          v-model="sectionData.phone"
          v-maska="'+7 (###) ###-##-##'"
          :regular-value="sectionData.phone?.length !== 18"
          custom-placeholder="Ваш телефон"
          required
          class="promo-modal__input"
          @keyup="handleInput"
        />
      </form>

      <ACheckbox
        v-model="sectionData.approve"
        class="promo-modal__checkbox"
        label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
      />

      <AButton
        class="promo-modal__button"
        label="Отправить"
        :disabled="sectionData.phone?.length !== 18 || !sectionData.approve"
        @click="sendForm"
      />

      <span v-if="promo?.erid" class="promo-modal__erid">erid: {{ promo.erid }}</span>
    </template>
  </APopup>
</template>

<script setup>
import APopup from '~/components/_ui/a-popup.vue';
import ATitle from '~/components/_ui/a-title.vue';
import AInput from '~/components/_ui/a-input.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useApiPostLeads } from '@/composables/api/';
import { useTimeoutFn } from '@vueuse/core';

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  reachGoalSuccess: {
    type: String,
    default: null
  },
  promo: {
    type: Object,
    default: () => {
      return {};
    }
  }
});

const emit = defineEmits(['close']);

const indexStore = useIndexStore();
const { mutateAsync: postLeads } = useApiPostLeads();

const sectionData = reactive({
  approve: false,
  phone: '+7 ('
});

const titleText = computed(() => props.promo?.form_title || props.promo?.title || '');

const isSent = ref(false);
const isRateLimited = ref(false);

const handleClose = () => {
  indexStore.isOpenLendModal = false;
  indexStore.landParams = null;
  isSent.value = false;
  isRateLimited.value = false;
  emit('close');
};

const { start: startClose } = useTimeoutFn(
  handleClose,
  4000,
  { immediate: false }
);

const handleInput = (event) => {
  if (event.target.value.length < 4) {
    sectionData.phone = '+7 (';
  }
};

const sendForm = async () => {
  let utm_campaign;
  const device = useCookie('viewport');

  if (indexStore.path) {
    utm_campaign = indexStore.path === 'ssuz' ? 'college' : indexStore.path === 'vuz' ? 'vuz' : undefined;
  }

  const body = {
    phone: sectionData.phone,
    entity_type: 'Promo',
    entity_id: props.promo.id,
    cid: indexStore.cid,
    url: window.location.href,
    device: device.value,
    content: props.promo.organization?.name || ''
  };
  const params = {
    land: 'portfolio_demo',
    utm_term: 'popup',
    utm_source: 'portfolio_demo_seo',
    utm_campaign
  };

  const data = await postLeads({ params, body });

  isRateLimited.value = data?.statusCode === 429;

  // Глобальная цель при успешной отправке лида
  if (!isRateLimited.value) {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');

    // Цель из пропа reachGoalSuccess (для ТГБ и других промо)
    if (props.reachGoalSuccess) {
      ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', props.reachGoalSuccess);
    }

    // Цель из landParams (для других форм)
    if (indexStore.landParams?.ymAction) {
      ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', indexStore.landParams.ymAction);
    }
  }

  isSent.value = true;
  startClose();
};
</script>

<style lang="scss">
.promo-modal {
  width: 100%;
  display: flex;
  height: 100%;
  flex-direction: column;
  border-radius: 0;
  padding: to-rem(50) to-rem(20) to-rem(32);
  justify-content: center;
  inset: 0;

  @media (min-width: 768px) {
    height: max-content;
    padding: to-rem(40);
    margin: auto;
    border-radius: var(--border-radius-x4);
    max-width: to-rem(640);
    inset: -50%;
  }

  &__title,
  &__description {
    margin-bottom: to-rem(24);
  }

  &__description {
    font-weight: 700;
    font-size: to-rem(16);
    line-height: to-rem(24);

    @media (min-width: 768px) {
      max-width: to-rem(360);
      font-size: to-rem(18);
      line-height: to-rem(26);
    }
  }

  &__logo {
    &-image {
      margin-bottom: to-rem(24);

      @media (min-width: 768px) {
        height: to-rem(48);
        margin-bottom: to-rem(40);
      }
    }
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: to-rem(10);
    margin-bottom: to-rem(16);
  }

  &__checkbox.a-checkbox {
    align-items: flex-start;
    margin-bottom: to-rem(16);
    padding: 0;
    background-color: inherit;

    @media (min-width: 768px) {
      margin-top: 0;
    }

    &:hover {
      background-color: inherit;
    }

    .a-checkbox__box {
      margin-top: to-rem(3);
    }
  }

  &__erid {
    position: absolute;
    bottom: to-rem(8);
    left: to-rem(16);
    color: var(--base-gray-40);
    font-size: to-rem(10);
    line-height: to-rem(14);

    @media (min-width: 768px) {
      bottom: to-rem(16);
      left: to-rem(16);
      font-size: to-rem(12);
    }
  }
}
</style>
