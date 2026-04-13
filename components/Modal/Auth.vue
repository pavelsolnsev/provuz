<template>
  <APopup popup-class="auth-popup" is-hide-outside @close="handleClose">
    <ATitle tag="h2" class="auth-popup__title">{{ sectionData.title }}</ATitle>

    <template v-if="sectionData.step === 1">
      <p class="auth-popup__description">
        Мы отправим код или позвоним.<br />
        Код может прийти на почту или в СМС.
      </p>

      <ATabs
        v-model="sectionData.currentTab"
        :items="tabsItems"
        :inject-styles="navigateInjectStyles"
        class="auth-popup__tabs"
      />

      <AInput
        :key="sectionData.currentTab"
        v-model="inputData[sectionData.currentTab].value"
        v-maska="sectionData.currentTab === 'phone' ? '+7 (###) ###-##-##' : false"
        :name="sectionData.currentTab"
        :regular-value="regularValue"
        :custom-placeholder="inputData[sectionData.currentTab].placeholder"
        :max-length="256"
        required
        class="auth-popup__input"
        @enter="handleEnter"
        @input="changeInput"
        @focus="focusInput"
      />

      <ACheckbox
        v-model="sectionData.approve"
        class="auth-popup__checkbox"
        label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
      />

      <AButton
        class="auth-popup__button"
        label="Войти"
        :disabled="regularValue || !sectionData.approve"
        @click="handleStep"
      />
    </template>

    <template v-if="sectionData.step === 2">
      <p v-if="sectionData.currentTab === 'phone'" class="auth-popup__description">
        Мы отправили смс сообщение с кодом подтверждения на номер
        <span class="auth-popup__description-accent">{{ inputData[sectionData.currentTab].value }}</span>
      </p>
      <div v-else class="auth-popup__description">
        <p>Мы отправили код на почту</p>
        <span class="auth-popup__description-accent">{{ inputData[sectionData.currentTab].value }}</span>
        <button
          v-if="!authStore.modalParams"
          class="auth-popup__description auth-popup__description-accent auth-popup__description-button"
          @click="handleStep(false)"
        >
          Изменить e-mail
        </button>
      </div>

      <AOtpInput
        v-model="phoneCode"
        :invalid="sectionData.isInvalidCode"
        class="auth-popup__otp-input"
        :use-autofocus="sectionData.step === 2"
      />

      <AButton
        :label="`${sectionData.repeatButtonLabel}${formattedTime}`"
        :disabled="totalSeconds !== 0"
        @click="repeatSendUserCode"
      />
    </template>

    <template v-if="sectionData.step === 3">
      <p class="auth-popup__description">
        Вы превысили лимит запросов кода подтверждения на {{ sectionData.currentTab === 'phone' ? 'номер' : 'email' }}
        <br />
        <span class="auth-popup__description-accent">
          {{ inputData[sectionData.currentTab].value }}
        </span>
        Повторите попытку через 1 час.
      </p>
    </template>
  </APopup>
</template>

<script setup>
import APopup from '~/components/_ui/a-popup.vue';
import ATitle from '~/components/_ui/a-title.vue';
import ATabs from '~/components/_ui/a-tabs.vue';
import AInput from '~/components/_ui/a-input.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AButton from '~/components/_ui/a-button.vue';
import AOtpInput from '~/components/_ui/a-otp-input.vue';
import { useApiPostAuthCode, useApiDeleteUser, useApiPostAuth, useApiUser } from '@/composables/api/';

const emit = defineEmits(['close-modal']);
const router = useRouter();
const indexStore = useIndexStore();
const authStore = useAuthStore();
const { user } = storeToRefs(useAuthStore());
const { setToken, clearToken } = useToken();
const sectionData = reactive({
  title: 'Авторизация',
  currentTab: 'phone',
  approve: false,
  step: 1,
  repeatButtonLabel: 'Запросить код повторно',
  isInvalidCode: false
});

const DEFAULT_INPUT = '+7 (';
const phoneCode = ref(null);
const inputData = reactive({
  email: {
    value: null,
    placeholder: 'Email',
    active: false
  },
  phone: {
    value: null,
    placeholder: 'Телефон',
    active: false
  }
});

const navigateInjectStyles = `
  .swiper-wrapper {
    flex-direction: column;
    gap: 0.5rem;

    @media (min-width: 768px) {
      gap: 0;
      flex-direction: row;
    }
  }
`;

const EMAIL_REGEXP =
  /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/iu;

const regularValue = computed(() =>
  sectionData.currentTab === 'phone'
    ? inputData[sectionData.currentTab].value?.length !== 18
    : !EMAIL_REGEXP.test(inputData[sectionData.currentTab].value)
);

const tabsItems = [
  { name: 'По номеру телефона', slug: 'phone' },
  { name: 'По e-mail', slug: 'email' }
];

const clearUserState = () => {
  authStore.user = null;
  authStore.isOpenModal = false;
  authStore.modalSource = null;
  authStore.modalParams = null;
};

const handleClose = () => {
  clearUserState();
  emit('close-modal');
};

const { mutateAsync: postAuth } = useApiPostAuth();
const { mutateAsync: deleteUser } = useApiDeleteUser();
const token = ref();
const userQuery = useApiUser(token, false);

watch(phoneCode, async (v) => {
  // Сбрасываем ошибку при начале ввода нового кода
  sectionData.isInvalidCode = false;

  if (v) {
    if (!authStore.modalParams) {
      const device = useCookie('viewport');

      const body = {
        [sectionData.currentTab]: inputData[sectionData.currentTab].value,
        password: v,
        cid: indexStore.cid,
        url: location.href,
        city: indexStore.city?.name || 'Россия',
        device: device.value
      };

      try {
        const { access_token, expires_in } = await postAuth(body);
        token.value = access_token;
        setToken(access_token, expires_in);
        stopTimer();

        if (!authStore.hideRedirectToProfile) {
          await router.push('/profile/personal/');
        } else {
          authStore.hideRedirectToProfile = false;
          await userQuery.refetch();
          const userData = userQuery.data.value;
          user.value = userData;
          emit('close-modal');
        }
      } catch {
        sectionData.isInvalidCode = true;
      }
    } else if (authStore.modalParams.action === 'delete') {
      try {
        await deleteUser({ password: String(v) });
        stopTimer();
        clearUserState();
        clearToken();
        await navigateTo('/');
      } catch {
        sectionData.isInvalidCode = true;
      }
    }
  }
});

const timer = ref(null);
const totalSeconds = ref(120);

const formattedTime = computed(() => {
  const mins = Math.floor(totalSeconds.value / 60);
  const secs = totalSeconds.value % 60;
  return totalSeconds.value ? ` (${String(mins).padStart(1, '0')}m ${String(secs).padStart(2, '0')}s)` : '';
});

const startTimer = () => {
  if (timer.value) return;
  timer.value = setInterval(() => {
    if (totalSeconds.value > 0) {
      totalSeconds.value--;
    } else {
      stopTimer();
    }
  }, 1000);
};

const stopTimer = () => {
  if (timer.value) {
    clearInterval(timer.value);
    timer.value = null;
  }
};

const handleEnter = () => {
  if (!regularValue.value) {
    handleStep();
  }
};

const changeInput = (value) => {
  if (sectionData.currentTab !== 'phone') {
    return;
  }

  if (value.length < 4) {
    inputData[sectionData.currentTab].value = DEFAULT_INPUT;
  }
};

const focusInput = (value) => {
  if (sectionData.currentTab !== 'phone') {
    return;
  }

  if (value && !inputData[sectionData.currentTab].value) {
    inputData[sectionData.currentTab].value = DEFAULT_INPUT;
  }
  if (!value && inputData[sectionData.currentTab].value === DEFAULT_INPUT) {
    inputData[sectionData.currentTab].value = null;
  }
};

const { mutateAsync: postAuthCode } = useApiPostAuthCode();

const sendUserCode = async (key) => {
  const device = useCookie('viewport');

  const body = {
    [key]: inputData[key].value,
    cid: indexStore.cid,
    action: authStore.modalParams ? authStore.modalParams.action : 'login',
    url: location.href,
    city: indexStore.city?.name || 'Россия',
    device: device.value,
    ...authStore.modalSource
  };

  return await postAuthCode(body);
};

if (authStore.modalParams && authStore.modalParams.action === 'delete') {
  const { key, value } = authStore.modalParams;

  sectionData.title = 'Удаление аккаунта';
  sectionData.currentTab = key;
  sectionData.step = 2;
  inputData[key].value = value;
  totalSeconds.value = 120;
  startTimer();
  const payload = await sendUserCode(key);

  if (!payload.success) {
    stopTimer();
    sectionData.step = 3;
  }
}

const handleStep = async (isNext = true) => {
  if (isNext) {
    const data = await sendUserCode(sectionData.currentTab);

    if (data?.success) {
      sectionData.step++;
      totalSeconds.value = 120;
      startTimer();
      return;
    }

    sectionData.step = 3;
  } else {
    sectionData.step--;
    sectionData.isInvalidCode = false;
    stopTimer();
  }
};

const repeatSendUserCode = async () => {
  const data = await sendUserCode(sectionData.currentTab);

  if (data?.success) {
    totalSeconds.value = 120;
    startTimer();
    return;
  }

  sectionData.step = 3;
};

onUnmounted(() => {
  stopTimer();
});
</script>

<style lang="scss">
.auth-popup {
  width: 100%;
  height: 100%;
  display: flex;
  max-height: 100%;
  margin: 0;
  top: 0;
  right: 0;
  flex-direction: column;
  border-radius: 0;

  @media (min-width: 768px) {
    width: to-rem(640);
    inset: 0;
    margin: 10% auto;
    height: max-content;
    border-radius: var(--border-radius-x4);
  }

  &__title,
  &__description,
  &__tabs {
    margin-bottom: to-rem(24);
  }

  &__description {
    font-weight: 500;

    @media (min-width: 768px) {
      font-size: to-rem(18);
      line-height: to-rem(26);
    }

    &-accent {
      display: block;
      color: var(--base-blue);
    }

    &-button {
      display: block;
      background-color: inherit;
      border: none;
      cursor: pointer;
      text-decoration: underline;
      margin-bottom: 0;
    }
  }

  &__tabs {
    width: 100%;

    .a-navigation {
      &__list {
        flex-direction: column;
      }

      &__button,
      &__item {
        width: -moz-available;
        width: -webkit-fill-available;
      }

      &__item:last-child {
        margin-left: to-rem(16);
      }
    }

    swiper-slide {
      flex: 1 1 100%;
    }
  }

  &__otp-input {
    margin-inline: auto;
    margin-bottom: to-rem(16);
  }

  &__input,
  &__checkbox {
    margin-bottom: to-rem(16);
  }

  &__input {
    max-height: max-content;
  }

  &__checkbox {
    background-color: transparent;
    padding: 0;

    &:hover {
      background-color: transparent;
    }

    .a-checkbox__box {
      margin-top: to-rem(4);
      border-radius: var(--border-radius-x1);
    }

    .a-checkbox__label-text {
      color: var(--base-gray-60);
      font-size: to-rem(14);
      font-weight: 400;
      line-height: to-rem(22);
    }
  }

  &__bottom {
    &-text {
      text-align: center;
      font-weight: 400;
      margin-bottom: to-rem(14);

      @media (min-width: 768px) {
        font-size: to-rem(16);
        line-height: to-rem(24);
      }
    }

    &-button {
      color: var(--base-blue);
      text-decoration: underline;
      background-color: inherit;
      border: none;
      font-weight: 500;
      cursor: pointer;
    }
  }
}
</style>
