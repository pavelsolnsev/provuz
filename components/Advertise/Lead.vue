<template>
  <div class="advertise-lead">
    <ATitle tag="h2" class="advertise-lead__title">Рассчитать стоимость или получить консультацию</ATitle>

    <form class="advertise-lead__form">
      <AInput
        ref="input"
        v-model="data.phone"
        v-maska="'+7 (###) ###-##-##'"
        name="phone"
        placeholder="Телефон"
        class="advertise-lead__input"
        @focus="focusInput"
        @input="changeInput"
      />

      <AInput v-model="data.name" name="name" placeholder="Имя" class="advertise-lead__input" />

      <AInput
        v-model="data.orgName"
        name="orgName"
        placeholder="Название учебного заведения"
        class="advertise-lead__input"
      />

      <AButton
        variant="quaternary"
        :disabled="data.phone?.length !== 18 || !isApprove"
        class="advertise-lead__button"
        @click="sendForm"
        >Получить консультацию</AButton
      >
    </form>

    <ACheckbox
      v-model="isApprove"
      class="advertise-lead__checkbox"
      label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
    />

    <NuxtImg src="/images/bg_banner.webp" alt="Bg" class="advertise-lead__bg" loading="lazy" />

    <APopup v-if="showModal" popup-class="advertise-lead__modal" :open="showModal" @close="showModal = false">
      <div class="advertise-lead__modal-content">
        <template v-if="!isError">
          <div class="advertise-lead__modal-info">
            <p class="advertise-lead__modal-first-text">Спасибо, ваша заявка отправлена</p>
            <p class="advertise-lead__modal-second-text">Очень скоро наши специалисты свяжутся с вами.</p>
          </div>

          <NuxtImg
            src="/images/advertise/thanks-robot.webp"
            alt="Icon"
            width="168"
            loading="lazy"
            class="advertise-lead__modal-img"
          />
        </template>
        <p v-else class="advertise-lead__modal-first-text">Лимит исчерпан. Попробуйте оставить заявку завтра.</p>
      </div>
    </APopup>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AInput from '~/components/_ui/a-input.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiPostLeads } from '@/composables/api/';
import APopup from '~/components/_ui/a-popup.vue';
import { useTimeoutFn } from '@vueuse/core';

const indexStore = useIndexStore();
const DEFAULT_INPUT = '+7 (';
const DEFAULT_DATA = {
  phone: '',
  name: '',
  orgName: ''
};
const data = ref({
  ...DEFAULT_DATA
});
const isApprove = ref(false);
const showModal = ref(false);
const isError = ref(false);
const { mutateAsync: postLeads } = useApiPostLeads();

const { start } = useTimeoutFn(
  () => {
    showModal.value = false;
    isError.value = false;
    isApprove.value = false;
    data.value = { ...DEFAULT_DATA };
  },
  4000,
  { immediate: false }
);

const focusInput = (value) => {
  if (value && !data.value.phone) {
    data.value.phone = DEFAULT_INPUT;
  }
  if (!value && data.value.phone === DEFAULT_INPUT) {
    data.value.phone = null;
  }
};

const changeInput = (value) => {
  if (value?.length < 4) {
    data.value.phone = DEFAULT_INPUT;
  }
};

const sendForm = async () => {
  try {
    const device = useCookie('viewport');

    const textOrg = data.value.orgName ? 'Название учебного заведения: ' + data.value.orgName + '; ' : '';
    const textName = data.value.name ? 'Имя: ' + data.value.name : '';

    const body = {
      phone: data.value.phone,
      entity_type: 'B2B',
      entity_id: null,
      cid: indexStore.cid,
      url: window.location.href,
      device: device.value,
      content: `${textOrg}${textName}`
    };
    const params = {
      land: 'promotionb2b',
      utm_term: 'Website Advertising',
      utm_source: 'portfolio_demo',
      utm_campaign: 'b2b',
      utm_medium: 'Direct SMM'
    };

    const payload = await postLeads({ params, body });

    // Глобальная цель при успешной отправке лида
    if (payload.success !== false) {
      ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');
    }

    if (!payload.success && payload.statusCode === 429) {
      isError.value = true;
    }

    showModal.value = true;
    start();
  } catch (err) {
    console.error(err);
  }
};
</script>

<style lang="scss">
.advertise-lead__modal {
  width: 100%;
  height: 100%;
  display: flex;
  max-height: 100%;
  margin: 0;
  top: 0;
  right: 0;

  @media (min-width: 768px) {
    width: to-rem(640);
    inset: 0;
    margin: auto;
    height: max-content;
    padding: to-rem(40);
  }

  &-content {
    display: flex;
    justify-content: space-between;
    margin-top: to-rem(50);

    @media (min-width: 768px) {
      margin-top: to-rem(0);
      align-items: center;
    }
  }

  &-info {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
  }

  &-first-text {
    font-weight: 700;
    font-size: to-rem(22);
    line-height: to-rem(28);
  }

  &-second-text {
    font-size: to-rem(16);
    line-height: to-rem(24);
  }

  &-img {
    flex-shrink: 0;
    height: max-content;
  }
}
</style>

<style lang="scss" scoped>
.advertise-lead {
  padding: to-rem(16);
  background-color: var(--base-blue);
  border-radius: var(--border-radius-x2);
  position: relative;

  &__title {
    position: relative;
    z-index: 1;
    color: var(--base-white);
    margin-bottom: to-rem(24);
  }

  &__form {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
    margin-bottom: to-rem(12);

    @media (min-width: 1024px) {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
    }
  }

  &__bg {
    border-radius: var(--border-radius-x4);
    overflow: hidden;
    position: absolute;
    object-fit: cover;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__input {
    border-radius: var(--border-radius-x2);

    :deep(.a-input__container) {
      border-radius: var(--border-radius-x2);
    }
  }

  &__checkbox {
    position: relative;
    z-index: 1;

    &:deep(.a-checkbox__box) {
      position: relative;
    }
    &:deep(.a-checkbox__switch) {
      border-color: var(--base-white) !important;
    }
    &:deep(.a-checkbox__label-text) {
      color: var(--base-gray-10);
      font-size: to-rem(12);
      line-height: to-rem(16);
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
