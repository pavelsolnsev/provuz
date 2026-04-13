<template>
  <button v-if="!isOpen" class="ai-consultant-button" @click="openChat">
    <div class="ai-consultant-button__icon-wrapper">
      <NuxtImg
        src="/images/ai-new.webp"
        width="56"
        height="56"
        alt="AI Icon"
        loading="lazy"
        class="ai-consultant-button__icon ai-consultant-button__icon--mobile"
      />
      <NuxtImg
        src="/images/ai-icon.webp"
        width="25"
        height="24"
        alt="AI Icon"
        loading="lazy"
        class="ai-consultant-button__icon ai-consultant-button__icon--desktop"
      />
    </div>

    <span class="ai-consultant-button__title">Спросить профИИ</span>
  </button>

  <transition name="slide">
    <div v-if="isOpen" ref="target" class="ai-consultant">
      <header class="ai-consultant__header">
        <NuxtImg
          src="/images/ai-icon-mobile.webp"
          alt="AI Icon"
          width="77"
          class="ai-consultant__icon"
          loading="lazy"
        />

        <div class="ai-consultant__header-content">
          <p>Меня зовут профИИ</p>
          <p>Я здесь чтобы помочь тебе.</p>
        </div>

        <IconAiClose class="ai-consultant__close" @click="closeChat" />
      </header>

      <div class="ai-consultant__content">
        <p v-if="phoneParams.isManyAttempts" class="ai-consultant__error">
          Вы превысили лимит запросов кода подтверждения на номер
          <span class="ai-consultant__error-number">
            {{ phoneParams.number }}
          </span>
          <br />
          Повторите попытку через 1 час.
        </p>

        <template v-else>
          <div v-if="step === 1 && messagesList?.length" ref="messageBlock" class="ai-consultant__message-block">
            <!-- Here messages -->
            <div v-for="(msg, index) in messagesList" :key="index" class="message__wrapper">
              <div
                v-if="msg.role === 'assistant' || msg.role === 'dots' || msg.role === 'tool'"
                class="message__icon-wrapper"
                :class="{
                  invisible: lastAssistantMsgIndex !== index || invisibleMessages,
                  visible: msg.role === 'dots' || msg.role === 'tool'
                }"
              >
                <NuxtImg
                  src="/images/ai-icon.webp"
                  width="32"
                  height="31"
                  alt="AI Icon"
                  class="message__icon"
                  loading="lazy"
                />
              </div>

              <div
                class="message"
                :class="{
                  'user': msg.role === 'user',
                  'assistant': msg.role === 'assistant' || msg.role === 'tool',
                  'assistant-arrow':
                    (msg.role === 'assistant' && lastAssistantMsgIndex === index) || msg.role === 'tool',
                  'message__dots': msg.role === 'dots',
                  'wide': msg.role === 'tool' && msg.specialities?.length
                }"
              >
                <IconAssistantMsgArrow
                  v-if="(msg.role === 'assistant' && lastAssistantMsgIndex === index) || msg.role === 'tool'"
                  class="arrow-icon"
                />
                <IconUserMsgArrow v-if="msg.role === 'user'" class="user-icon" />
                <IconLoaderMsgArrow v-if="msg.role === 'dots'" class="dots-icon" />

                <template v-if="msg.role === 'tool' && msg.specialities?.length">
                  <ul v-for="spec in msg.specialities" :key="spec.id" class="message__spec-list">
                    <div v-if="spec.name" class="message__bold message__header">
                      <IconMsgCheckpoint /> <span>{{ spec.name }}</span>
                    </div>

                    <li v-if="spec.university">
                      <span class="message__bold">Университет: </span> {{ spec.university }}
                    </li>
                    <li v-if="spec.education_type">
                      <span class="message__bold">Форма обучения: </span>{{ spec.education_type }}
                    </li>
                    <li v-if="spec.level_code"><span class="message__bold">Уровень: </span> {{ spec.level_code }}</li>
                    <li v-if="spec.city">
                      <span class="message__bold">Город: </span> {{ spec.city }}
                      <span v-if="spec.region">, {{ spec.region }}</span>
                    </li>
                  </ul>
                </template>

                <span v-else-if="msg.notFound" class="message__text">{{ msg.notFound }}</span>

                <span v-else-if="msg.role !== 'dots'" class="message__text">{{ msg.content }}</span>

                <template v-else>
                  <div class="message__dot" />
                  <div class="message__dot" />
                  <div class="message__dot" />
                </template>
              </div>
            </div>
          </div>

          <footer class="ai-consultant__footer">
            <template v-if="step === 0">
              <ATitle
                tag="h3"
                title="Для начала работы необходимо авторизоваться"
                class="ai-consultant__footer-title"
                size="md"
              />

              <AInput
                v-model="phoneParams.number"
                v-maska="'+7 (###) ###-##-##'"
                :regular-value="regularValue"
                name="phone"
                custom-placeholder="Телефон"
                required
                class="ai-consultant__footer-phone"
              />

              <AOtpInput
                v-if="phoneParams.isShowCode"
                v-model="phoneParams.code"
                :invalid="phoneParams.isInvalidParams"
                class="ai-consultant__otp-input"
                :use-autofocus="true"
              />

              <AButton
                label="Отправить"
                variant="secondary"
                size="large"
                class="ai-consultant__footer-send"
                :disabled="isSubmitDisabled"
                @click="goToChat"
              />

              <ACheckbox
                v-model="approve"
                class="ai-consultant__footer-checkbox"
                label-text=" Я даю согласие на обработку персональных данных,
               согласен на получение информационных рассылок и соглашаюсь c
                <a href='/files/privacy_policy.pdf' target='_blank'>политикой конфиденциальности</a>"
              />
            </template>
            <template v-if="step === 1">
              <div v-if="suggestions?.length" class="ai-consultant__footer-tags">
                <button
                  v-for="(tag, index) in suggestions"
                  :key="index"
                  class="ai-consultant__footer-tag"
                  :class="{
                    readonly: isPending
                  }"
                  :disabled="isPending"
                  @click="sendMessage(tag)"
                >
                  {{ tag }}
                </button>
              </div>

              <AInput
                v-if="!isHasTool"
                v-model="messageInput"
                placeholder="Задать любой вопрос"
                class="ai-consultant__input"
                autocomplete="off"
                @enter="handleInputEnter"
              >
                <template #append>
                  <AButton
                    variant="secondary"
                    size="small"
                    :disabled="isPending || !messageInput"
                    class="ai-consultant__footer-button"
                    @click="handleInput"
                  >
                    <IconArrowInput style="flex-shrink: 0" />
                  </AButton>
                </template>
              </AInput>

              <AButton v-else variant="secondary" block class="ai-consultant__footer-repeat" @click="handleRepeat">
                Начать заново
              </AButton>

              <NuxtLink
                to="https://t.me/example/?text=Демо:%20вопрос%20о%20поступлении"
                rel="nofollow"
                target="_blank"
                class="ai-consultant__link"
              >
                <IconTgLink />
                <span>Консультант в Telegram</span>
              </NuxtLink>
            </template>
          </footer>
        </template>
      </div>
    </div>
  </transition>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AInput from '~/components/_ui/a-input.vue';
import AOtpInput from '~/components/_ui/a-otp-input.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiPostAuth, useApiPostLeads, useApiPostAuthCode, useApiUser } from '@/composables/api/';
import { onClickOutside } from '@vueuse/core';
import { useApiNeuroConsulter } from '~/composables/api';
import IconAiClose from '~/components/_icons/IconAiClose.vue';
import IconMsgCheckpoint from '~/components/_icons/IconMsgCheckpoint.vue';
import IconArrowInput from '~/components/_icons/IconArrowInput.vue';
import IconTgLink from '~/components/_icons/IconTgLink.vue';
import IconAssistantMsgArrow from '~/components/_icons/IconAssistantMsgArrow.vue';
import IconUserMsgArrow from '~/components/_icons/IconUserMsgArrow.vue';
import IconLoaderMsgArrow from '~/components/_icons/IconLoaderMsgArrow.vue';

const indexStore = useIndexStore();
const authStore = useAuthStore();
const { setToken } = useToken();

const { execute } = useTimedRequest(sendLead, {
  storageKey: 'ai-lead-timeout',
  cooldownHours: 12
});

const isOpen = ref(false);
const messageInput = ref(null);
const DEFAULT_PHONE_DATA = {
  number: null,
  code: null,
  isInvalidParams: false,
  isShowCode: false,
  isManyAttempts: false
};
const phoneParams = ref({ ...DEFAULT_PHONE_DATA });
const approve = ref(false);
const messageBlock = ref(null);
const step = ref(0);
const timeout = ref(null);
const sendList = ref([]);

const regularValue = computed(() => phoneParams.value.number?.length !== 18);
const invisibleMessages = computed(
  () => messagesList.value.some((m) => m.role === 'dots') || messagesList.value.some((m) => m.role === 'tool')
);
const isSubmitDisabled = computed(
  () =>
    regularValue.value ||
    !approve.value ||
    (phoneParams.value.isShowCode && (phoneParams.value.code?.length !== 6 || phoneParams.value.isInvalidParams))
);

watch(
  () => authStore.isAuth,
  (v) => {
    if (!v) {
      handleRepeat();
      closeChat();
    }
  }
);

const target = ref(null);
onClickOutside(target, closeChat);

const DEFAULT_SUGGESTIONS = ['Программирование', 'Дизайн', 'Искусственный интеллект', 'Менеджмент', 'Медицина'];
const DEFAULT_MESSAGE_LIST = [
  {
    role: 'assistant',
    content: `Привет! Я помогу подобрать программы обучения в колледжах и вузах`,
    suggestions: DEFAULT_SUGGESTIONS
  }
];

watch(isOpen, (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : null;
});

const { mutateAsync: postAuth } = useApiPostAuth();
const token = ref();
const userQuery = useApiUser(token, false);

watch(
  () => phoneParams.value.code,
  async (v) => {
    if (v) {
      const device = useCookie('viewport');

      const body = {
        phone: phoneParams.value.number,
        password: v,
        cid: indexStore.cid,
        url: location.href,
        city: indexStore.city?.name || 'Россия',
        device: device.value
      };

      try {
        const payload = await postAuth(body);
        if (!payload) {
          phoneParams.value.isInvalidParams = true;
          return;
        }
        const { access_token, expires_in } = payload;
        setToken(access_token, expires_in);
        token.value = access_token;
        await userQuery.refetch();
        const user = userQuery.data.value;

        if (user) {
          authStore.user = user;
          step.value++;
          timeout.value = setTimeout(execute, 180000);
        }
      } catch (error) {
        console.error(error);
        phoneParams.value.isInvalidParams = true;
      }
    } else {
      phoneParams.value.isInvalidParams = true;
    }
  }
);

const openChat = () => {
  isOpen.value = true;
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'ai_consult_button');

  if (authStore.isAuth) {
    step.value++;

    if (timeout.value) {
      return;
    }

    timeout.value = setTimeout(execute, 180000);
  }
};

const { data, mutateAsync: sendData, isPending, error } = useApiNeuroConsulter();

const messagesList = ref([...DEFAULT_MESSAGE_LIST]);

const isHasTool = computed(() => !!messagesList.value.findLast((m) => m.role === 'tool'));

function closeChat() {
  isOpen.value = false;
  step.value = 0;
  phoneParams.value = { ...DEFAULT_PHONE_DATA };
}

const handleRepeat = async () => {
  messagesList.value = [...DEFAULT_MESSAGE_LIST];
  suggestions.value = [...DEFAULT_SUGGESTIONS];
};

function convertMessages(list) {
  return list
    .map((m) => {
      if (m.role === 'assistant') {
        return `Ассистент: ${m.content}`;
      }
      if (m.role === 'user') {
        return `Пользователь: ${m.content}`;
      }
      if (m.role === 'tool' && m.specialities?.length) {
        return `Список: ${m.specialities.map(
          (el, idx) =>
            `${idx + 1}. Название: ${el.name}; Университет: ${el.university};
             Форма обучения: ${el.education_type};
              Уровень: ${el.level_code}; Город: ${el.city}, ${el.region} `
        )}`;
      }
    })
    .join('; ');
}

const { mutateAsync: postLeads } = useApiPostLeads();

async function sendLead() {
  let utm_campaign;

  const content = convertMessages(sendList.value);

  const device = useCookie('viewport');
  const locationName = indexStore.city?.name || indexStore.subject?.name;
  if (indexStore.path) {
    utm_campaign = indexStore.path === 'ssuz' ? 'college' : indexStore.path === 'vuz' ? 'vuz' : undefined;
  }
  const body = {
    phone: phoneParams.value.number || authStore.user?.phone,
    entity_type: 'NeuroConsulter',
    entity_id: null,
    cid: indexStore.cid,
    url: window.location.href,
    device: device.value,
    content
  };
  const params = {
    land: 'portfolio_demo',
    utm_term: 'profii',
    utm_source: 'portfolio_demo_seo',
    utm_campaign,
    city: locationName
  };
  const leadData = await postLeads({ params, body });

  // Глобальная цель при успешной отправке лида
  if (leadData?.statusCode !== 429) {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');
  }
}

const suggestions = ref([...DEFAULT_SUGGESTIONS]);

const lastAssistantMsgIndex = computed(() => messagesList.value.findLastIndex((m) => m.role === 'assistant'));

const { mutateAsync: postAuthCode } = useApiPostAuthCode();

const goToChat = async () => {
  if (authStore.isAuth) {
    step.value++;
    if (timeout.value) {
      removeTimeout();
    }
    timeout.value = setTimeout(execute, 180000);
    return;
  }
  const device = useCookie('viewport');
  const locationName = indexStore.city?.name || indexStore.subject?.name || 'Россия';

  const body = {
    phone: phoneParams.value.number,
    cid: indexStore.cid,
    action: 'login',
    url: location.href,
    city: locationName,
    device: device.value
  };
  const codeRes = await postAuthCode(body);

  if (!codeRes.success) {
    phoneParams.value.isManyAttempts = true;
    return;
  }

  phoneParams.value.isShowCode = true;
};

const sendMessage = async (msg) => {
  messagesList.value.push({ role: 'user', content: msg });

  messagesList.value.push({ role: 'dots' });

  if (messageBlock.value) {
    nextTick(() => {
      messageBlock.value.scrollBy({ top: messageBlock.value.scrollHeight, behavior: 'smooth' });
    });
  }

  await sendData({ messages: messagesList.value.slice(1, -1) });

  if (error.value) {
    console.error(error.value);
  }
  messagesList.value.pop();

  const { messages } = data.value;

  if (messages?.length) {
    messagesList.value = [
      ...messagesList.value,
      ...messages
        .map((m) => ({
          role: m.role,
          content: m.content,
          suggestions: m.suggestions,
          specialities: m.role === 'tool' && m.content ? JSON.parse(m.content)?.specialities : undefined,
          notFound:
            m.role === 'tool' && !JSON.parse(m.content)?.specialities?.length
              ? JSON.parse(m.content)?.message
              : undefined
        }))
        .filter((m) => m.content)
    ];
    const mes = messages.find((m) => m.role === 'assistant' && m.suggestions?.length);

    if (mes) {
      suggestions.value = mes?.suggestions?.length ? mes.suggestions : [];
    } else {
      suggestions.value = [];
    }
  }

  if (!sendList.value.find((m) => m.role === 'tool')) {
    sendList.value = [...messagesList.value];
  }

  if (messageBlock.value) {
    nextTick(() => {
      messageBlock.value.scrollBy({ top: messageBlock.value.scrollHeight, behavior: 'smooth' });
    });
  }
};

const handleInput = async () => {
  const copyText = messageInput.value;
  messageInput.value = null;
  await sendMessage(copyText);
};
const handleInputEnter = async () => {
  if (messageInput.value) {
    await handleInput();
  }
};

function removeTimeout() {
  if (timeout.value) {
    clearTimeout(timeout.value);
    timeout.value = null;
  }
}

onUnmounted(() => {
  removeTimeout();
});
</script>

<style lang="scss" scoped>
.ai-consultant-button {
  position: sticky;
  bottom: to-rem(54);
  right: to-rem(16);
  z-index: 99;
  display: flex;
  align-items: center;
  padding: 0;
  border-radius: var(--border-radius-x3);
  background-color: transparent;
  gap: 0;
  border: none;
  margin-left: auto;
  cursor: pointer;
  transition: background 0.3s ease;
  box-shadow: none;
  transform: translateZ(0);

  &:hover {
    background-color: transparent;
  }

  @media (min-width: 768px) {
    bottom: to-rem(64);
  }

  @media (min-width: 600px) and (max-width: 1023px) {
    padding: to-rem(10);
    padding-right: to-rem(12);
    background-color: var(--base-blue);
    gap: to-rem(10);
    box-shadow: 0px 0px 32px 0px var(--color-shadow);
    bottom: to-rem(64);
    right: to-rem(20);
    width: max-content;
    margin-bottom: to-rem(16);
    &:hover {
      background-color: var(--base-blue-hover);
    }
  }

  @media (min-width: 1024px) {
    padding: to-rem(4);
    padding-right: to-rem(12);
    background-color: var(--base-blue);
    gap: to-rem(10);
    box-shadow: 0px 0px 32px 0px var(--color-shadow);
    bottom: to-rem(20);
    right: to-rem(20);
    width: max-content;
    margin-right: to-rem(-8);
    margin-bottom: to-rem(24);

    &:hover {
      background-color: var(--base-blue-hover);
    }
  }

  &__icon {
    flex-shrink: 0;
    position: relative;
    object-fit: cover;
    margin-bottom: to-rem(16);

    &--mobile {
      width: to-rem(56);
      height: to-rem(56);

      @media (min-width: 600px) {
        display: none;
      }
    }

    &--desktop {
      display: none;

      @media (min-width: 600px) and (max-width: 1023px) {
        display: block;
        width: to-rem(25);
        height: to-rem(24);
        top: to-rem(3);
      }

      @media (min-width: 1024px) {
        display: block;
        width: to-rem(25);
        height: to-rem(24);
        top: to-rem(3);

        @media (min-width: 768px) {
          width: to-rem(32);
          height: to-rem(31);
          top: to-rem(6);
        }
      }
    }
  }

  &__icon-wrapper {
    @media (min-width: 600px) and (max-width: 1023px) {
      width: to-rem(32);
      height: to-rem(32);
      padding: to-rem(3.3);
      border-radius: to-rem(9);
      background-color: var(--base-white);
    }

    @media (min-width: 1024px) {
      width: to-rem(32);
      height: to-rem(32);
      padding: to-rem(3.3);
      border-radius: to-rem(9);
      background-color: var(--base-white);

      @media (min-width: 768px) {
        width: to-rem(42);
        height: to-rem(42);
      }
    }
  }

  &__title {
    color: var(--base-white);
    font-size: to-rem(16);
    line-height: to-rem(24);
    font-weight: 600;

    @media (max-width: 599px) {
      display: none;
    }
  }
}

.message {
  padding: to-rem(8);
  border-radius: to-rem(14);
  max-width: to-rem(216);
  width: max-content;
  line-height: to-rem(22);
  font-weight: 600;

  &.assistant {
    background-color: var(--base-gray-20);
    position: relative;
    z-index: 1;
  }

  .arrow-icon {
    position: absolute;
    left: 0;
    bottom: to-rem(-3);
    width: to-rem(38);
    height: to-rem(37);
    left: to-rem(-10);
  }

  &.user {
    position: relative;
    background-color: var(--base-blue-light);
    margin-left: auto;
    z-index: 2;
    margin-right: to-rem(10);
  }

  .user-icon {
    position: absolute;
    right: 0;
    width: to-rem(38);
    height: to-rem(37);
    right: to-rem(-10);
    bottom: to-rem(-3);
    background-color: transparent;
    z-index: 1;
  }

  &.wide {
    max-width: 75%;
  }

  &__wrapper {
    display: flex;
    gap: to-rem(10);
  }

  &__text {
    position: relative;
    z-index: 2;
  }

  &__bold {
    font-weight: 600;
  }

  &__header {
    display: flex;
    gap: to-rem(8);
    margin-bottom: to-rem(12);

    svg {
      flex-shrink: 0;
    }
  }

  &__spec-list {
    display: flex;
    flex-direction: column;
    gap: to-rem(2);
    position: relative;
    z-index: 2;

    &:not(:last-child) {
      margin-bottom: to-rem(20);
    }

    li {
      font-weight: 400;
    }
  }

  &__dots {
    background-color: var(--base-gray-20);
    position: relative;
    z-index: 1;
    display: flex;
    gap: to-rem(6);
    height: to-rem(28);
    align-self: flex-end;
  }

  .dots-icon {
    position: absolute;
    width: to-rem(47);
    height: to-rem(23);
    right: to-rem(13);
    bottom: to-rem(0);
  }

  &__dot {
    position: relative;
    z-index: 1;
    width: to-rem(8);
    height: to-rem(8);
    background-color: var(--base-gray-40);
    border-radius: 50%;
    animation: bounce 1.4s infinite ease-in-out both;
  }

  &__icon {
    width: to-rem(32);
    height: to-rem(31);
    flex-shrink: 0;
    position: relative;
    object-fit: cover;
    top: to-rem(4);

    &-wrapper {
      border-radius: to-rem(48);
      background-color: #005bf252;
      width: max-content;
      display: flex;
      align-items: center;
      justify-content: center;
      height: max-content;
      align-self: flex-end;
      padding: to-rem(5);

      &.invisible {
        visibility: hidden;
      }

      &.visible {
        visibility: visible;
      }
    }
  }
}

.ai-consultant {
  position: fixed;
  inset: 0;
  height: 100%;
  z-index: 1000;
  width: 100%;
  background: var(--base-white);

  @media (min-width: 768px) and (min-height: 685px) {
    box-shadow: 0px 0px 32px 0px var(--color-shadow);
    position: fixed;
    bottom: to-rem(20);
    right: to-rem(20);
    left: auto;
    top: auto;
    margin-bottom: 0;
    z-index: 1000;
    height: to-rem(620);
    width: to-rem(380);
    max-width: 90vw;
    background: var(--base-white);
    border-radius: var(--border-radius-x3);
    overflow: hidden;
  }

  @media (min-width: 1024px) {
    right: max(to-rem(20), calc((100vw - var(--layout-width)) / 2 + to-rem(45)));
  }

  &__error-text {
    margin-top: to-rem(12);
  }

  &__otp-input {
    margin-bottom: to-rem(12);
  }

  &__header {
    position: relative;
    z-index: -1;
    background-color: var(--base-blue);
    overflow: hidden;
    display: flex;
    gap: to-rem(16);

    &-content {
      color: var(--base-white);
      padding-block: to-rem(13);
      padding-right: to-rem(30);

      p {
        &:first-child {
          font-weight: 600;
          margin-bottom: to-rem(4);
          font-size: to-rem(20);
          line-height: to-rem(28);
        }

        &:last-child {
          font-weight: 500;
          font-size: to-rem(14);
          line-height: to-rem(22);
        }
      }
    }
  }

  &__icon {
    position: relative;
    top: 0;
    left: to-rem(2);
  }

  &__close {
    cursor: pointer;
    position: absolute;
    right: to-rem(8);
    top: to-rem(8);
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.7;
    }
  }

  &__error {
    font-weight: 500;

    &-number {
      color: var(--base-blue);
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    height: calc(100% + -4.5rem);
    position: relative;
    top: to-rem(-40);
    background-color: var(--base-white);
    padding: to-rem(16) to-rem(12);

    @media (min-width: 768px) and (min-height: 685px) {
      border-top-left-radius: var(--border-radius-x4);
      border-top-right-radius: var(--border-radius-x4);
    }
  }

  &__message {
    &-block {
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: to-rem(8);
      margin-bottom: to-rem(20);
      overflow-y: auto;

      @include block-scroll;

      &::-webkit-scrollbar {
        width: to-rem(3);
      }
    }
  }

  &__footer {
    position: relative;
    margin-top: auto;
    display: flex;
    flex-direction: column;

    &-button {
      width: to-rem(40);
      height: to-rem(40);

      &:deep():hover {
        --secondary-bg-hover: var(--base-blue);
      }
    }

    &-tags {
      display: flex;
      flex-wrap: wrap;
      gap: to-rem(8);
      margin-bottom: to-rem(20);
    }

    &-tag {
      background-color: transparent;
      outline: 1px solid var(--color-border);
      border-radius: to-rem(100);
      padding: to-rem(4) to-rem(8);
      line-height: to-rem(22);
      border: none;
      transition: background 0.3s ease;
      cursor: pointer;

      &:hover {
        background-color: var(--base-gray-20);
      }

      &.readonly {
        pointer-events: none;
        opacity: 0.7;
      }
    }

    &-title {
      margin-top: to-rem(100);
      margin-bottom: to-rem(24);
    }

    &-phone {
      margin-bottom: to-rem(10);
    }

    &-send,
    &-repeat {
      margin-bottom: to-rem(12);
    }

    &-checkbox {
      font-size: to-rem(12);
      line-height: to-rem(16);
      color: var(--base-gray-60);
      align-items: flex-start;

      &:deep(a) {
        color: var(--base-blue);
      }

      &:deep(.a-checkbox__box) {
        margin-top: to-rem(3);
      }
    }
  }

  &__input {
    width: 100%;
    margin-bottom: to-rem(16);

    &:deep(.a-input__container) {
      height: to-rem(56);
      padding-left: to-rem(16) !important;
      padding-right: to-rem(8);
      font-size: to-rem(16);
      line-height: to-rem(24);
      border-radius: var(--border-radius-x3);
    }
    &:deep(.a-input__textfield) {
      font-size: to-rem(16);
      line-height: to-rem(24);
    }
  }

  &__link {
    display: flex;
    align-items: center;
    gap: to-rem(12);
    font-size: to-rem(16);
    line-height: to-rem(24);
    font-weight: 600;
    color: var(--base-blue);
    margin-inline: auto;
    transition: color 0.3s ease;

    &:hover {
      color: var(--base-blue-hover);
    }
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.slide-enter-to {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.slide-leave-from,
.slide-leave-to {
  display: none;
}
</style>
