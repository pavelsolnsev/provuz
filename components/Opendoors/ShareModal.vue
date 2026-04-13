<template>
  <APopup popup-class="share-modal" @close="handleClose">
    <template v-if="isSent">
      <template v-if="isRateLimited">
        <ATitle tag="h2" class="share-modal__title">Лимит исчерпан.</ATitle>
        <p class="lend-modal__description">Попробуйте оставить заявку завтра.</p>
      </template>
      <template v-else>
        <ATitle tag="h2" class="share-modal__title">Спасибо!</ATitle>
        <p class="lend-modal__description">Твоя заявка отправлена.<br />Мы позвоним в ближайшее время.</p>
      </template>
    </template>
    <template v-else>
      <ATitle tag="h2" class="share-modal__title">Сообщите о дне открытых дверей</ATitle>

      <form class="share-modal__form">
        <AInput
          v-model="sectionData.link"
          :max-length="200"
          placeholder="Ссылка на мероприятие"
          class="share-modal__input"
        />

        <AInput
          v-model="sectionData.fio"
          :max-length="200"
          placeholder="ФИО ответственного лица"
          class="share-modal__input"
        />

        <AInput
          v-model="sectionData.phone"
          v-maska="'+7 (###) ###-##-##'"
          :regular-value="regularValue"
          :max-length="200"
          required
          custom-placeholder="Телефон ответственного лица"
          class="share-modal__input"
        />
      </form>

      <ACheckbox
        v-model="sectionData.approve"
        class="share-modal__checkbox"
        label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
      />

      <AButton
        class="share-modal__button"
        variant="secondary"
        label="Отправить"
        :disabled="sectionData.phone?.length !== 18 || !sectionData.approve"
        @click="sendForm"
      />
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

const emit = defineEmits(['close']);
const indexStore = useIndexStore();

const handleClose = () => {
  emit('close');
};

const sectionData = reactive({
  fio: null,
  link: null,
  phone: '',
  approve: false
});

const regularValue = computed(() => sectionData.phone?.length !== 18);
const isSent = ref(false);
const isRateLimited = ref(false);
const { mutateAsync: postLeads } = useApiPostLeads();

const { start: startReset } = useTimeoutFn(
  () => {
    isSent.value = false;
    isRateLimited.value = false;
    sectionData.fio = null;
    sectionData.link = null;
    sectionData.phone = '';
    sectionData.approve = false;
  },
  4000,
  { immediate: false }
);

const sendForm = async () => {
  const device = useCookie('viewport');

  const body = {
    phone: sectionData.phone,
    entity_type: 'EventSuggestion',
    entity_id: null,
    cid: indexStore.cid,
    url: window.location.href,
    device: device.value,
    content: `${sectionData.fio ? 'ФИО: ' + sectionData.fio + ', ' : ''}${
      sectionData.link ? 'Ссылка: ' + sectionData.link : ''
    }`
  };
  const params = {
    land: 'promotionb2b',
    utm_term: 'Website DOD',
    utm_source: 'portfolio_demo_seo',
    utm_campaign: 'b2b',
    utm_medium: 'Direct SMM'
  };

  const data = await postLeads({ params, body });

  // Глобальная цель при успешной отправке лида
  if (data?.statusCode !== 429) {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');
  }

  isRateLimited.value = data?.statusCode === 429;
  isSent.value = true;
  startReset();
};
</script>

<style lang="scss">
.share-modal {
  width: 100%;
  display: flex;
  height: 100%;
  flex-direction: column;
  border-radius: 0;
  padding: to-rem(50) to-rem(20) to-rem(32);
  inset: 0;
  margin-top: auto;

  @media (min-width: 768px) {
    height: max-content;
    padding: to-rem(40);
    margin: auto;
    border-radius: var(--border-radius-x4);
    max-width: to-rem(640);
    inset: -50%;
  }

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

  &__title {
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: to-rem(10);
    margin-bottom: to-rem(10);
  }

  &__input {
  }

  &__checkbox.a-checkbox {
    margin-top: auto;
    margin-bottom: to-rem(16);
    padding: 0;
    background-color: inherit;

    @media (min-width: 768px) {
      margin-top: 0;
    }

    &:hover {
      background-color: inherit;
    }
  }
}
</style>
