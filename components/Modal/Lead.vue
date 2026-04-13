<template>
  <APopup popup-class="lend-modal" @close="handleClose">
    <template v-if="isSent">
      <template v-if="isRateLimited">
        <ATitle tag="h2" class="lend-modal__title">Лимит исчерпан.</ATitle>
        <p class="lend-modal__description">Попробуйте оставить заявку завтра.</p>
      </template>
      <template v-else>
        <ATitle tag="h2" class="lend-modal__title">Спасибо!</ATitle>
        <p class="lend-modal__description">Твоя заявка отправлена.<br />Мы позвоним в ближайшее время.</p>
      </template>
    </template>
    <template v-else>
      <ATitle tag="h2" class="lend-modal__title">Оставьте заявку</ATitle>

      <p class="lend-modal__description">Заполните форму и специалист свяжется с вами в ближайшее время</p>

      <form class="lend-modal__form">
        <!-- <AInput
          v-model="sectionData.name"
          v-maska
          :max-length="50"
          placeholder="Ваше имя"
          data-maska="HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH"
          data-maska-tokens="H:[a-zA-ZА-ЯЁa-яё]"
          class="lend-modal__input"
        /> -->

        <AInput
          v-model="sectionData.phone"
          v-maska="'+7 (###) ###-##-##'"
          :regular-value="sectionData.phone?.length !== 18"
          custom-placeholder="Ваш телефон"
          required
          class="lend-modal__input"
          @keyup="handleInput"
        />
      </form>

      <ACheckbox
        v-model="sectionData.approve"
        class="lend-modal__checkbox"
        label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
      />

      <AButton
        class="lend-modal__button"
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

const emit = defineEmits(['close-lend']);

const indexStore = useIndexStore();

const { mutateAsync: postLeads } = useApiPostLeads();

const sectionData = reactive({
  approve: false,
  phone: '+7 ('
  // name: null
});

const isSent = ref(false);
const isRateLimited = ref(false);

const handleClose = () => {
  indexStore.isOpenLendModal = false;
  indexStore.landParams = null;
  isSent.value = false;
  isRateLimited.value = false;
  emit('close-lend');
};

const { start: startClose } = useTimeoutFn(handleClose, 4000, { immediate: false });

const handleInput = (event) => {
  if (event.target.value.length < 4) {
    sectionData.phone = '+7 (';
  }
};

const sendForm = async () => {
  let utm_campaign;
  const device = useCookie('viewport');

  if (indexStore.landParams?.utm_campaign !== undefined) {
    utm_campaign = indexStore.landParams.utm_campaign;
  } else if (indexStore.path) {
    utm_campaign = indexStore.path === 'ssuz' ? 'college' : indexStore.path === 'vuz' ? 'vuz' : undefined;
  }

  // Определяем город/регион для передачи в параметрах
  const locationName = indexStore.city?.name || indexStore.subject?.name;

  const body = {
    // name: sectionData.name || undefined,
    phone: sectionData.phone,
    entity_type: indexStore.landParams.entity_type,
    entity_id: indexStore.landParams.entity_id,
    cid: indexStore.cid,
    url: window.location.href,
    device: device.value,
    content: indexStore.landParams.content
      ? indexStore.landParams.content
      : indexStore.landParams.city
      ? 'Город: ' + indexStore.landParams.city
      : locationName
      ? 'Город: ' + locationName + (indexStore.landParams.direction ? `: ${indexStore.landParams.direction}` : '')
      : indexStore.landParams.direction
      ? indexStore.landParams.direction
      : undefined
  };
  const params = {
    land: 'portfolio_demo',
    utm_term: indexStore.landParams.term,
    utm_source: 'portfolio_demo',
    utm_campaign,
    city: locationName
  };

  const data = await postLeads({ params, body });

  isRateLimited.value = data?.statusCode === 429;

  // Глобальная цель при успешной отправке лида
  if (!isRateLimited.value) {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');

    if (indexStore.landParams.ymAction) {
      ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', indexStore.landParams.ymAction);
    }
  }

  isSent.value = true;
  startClose();
};
</script>

<style lang="scss">
.lend-modal {
  width: 100%;
  display: flex;
  height: 100%;
  flex-direction: column;
  border-radius: 0;
  padding: to-rem(50) to-rem(20) to-rem(32);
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

  &__form {
    display: flex;
    flex-direction: column;
    gap: to-rem(10);
    margin-bottom: to-rem(16);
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
