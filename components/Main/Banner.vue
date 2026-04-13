<template>
  <div
    class="main-banner"
    :class="{
      'first-slide': sectionData.isFirstSlider,
      'height': sectionData.step === 2 || sectionData.isEndQuestions,
      'is-global': isGlobal
    }"
  >
    <NuxtImg
      v-if="sectionData.isFirstSlider"
      src="/images/robot.webp"
      alt="Robot"
      class="main-banner__robot"
      :preload="{ fetchPriority: 'high' }"
    />
    <NuxtImg
      v-if="!isGlobal && sectionData.isFirstSlider"
      src="/images/bg_banner.webp"
      alt="Bg"
      class="main-banner__bg"
      :preload="{ fetchPriority: 'high' }"
    />
    <div v-if="sectionData.isFirstSlider" class="main-banner__content">
      <div class="main-banner__bolder-text">Привет!</div>
      <p class="main-banner__description">Подберу колледжи или вузы онлайн и сохраню в личном кабинете  </p>
    </div>

    <AButton v-if="sectionData.isFirstSlider" class="main-banner__button" variant="tertiary" @click="handleStartQuiz"
      >Поехали</AButton
    >

    <div ref="containerRef" class="swiper main-banner__swiper">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <div class="main-banner__container">
            <p class="main-banner__message">Еще немного и я смогу показать результаты...</p>

            <div ref="containerSubSwiperRef" class="swiper main-banner__swiper-sub">
              <div class="swiper-wrapper">
                <div v-for="(slide, index) in slides" :key="index" class="swiper-slide">
                  <p class="main-banner__question">{{ slide.question }}</p>

                  <AInput
                    v-if="sectionData.step === 2 && index === 1"
                    v-model="sectionData.search"
                    placeholder="Выберите город"
                    class="main-banner__search"
                    @input="handleInputSearch"
                  >
                    <template #prepend-icon>
                      <IconSearchModal />
                    </template>
                  </AInput>

                  <ClientOnly>
                    <ARadioGroup
                      v-if="slide.answers?.length"
                      v-model="selectedData[index]"
                      :options="slide.answers"
                      name="name"
                      trigger-position="left"
                      class="main-banner__answers"
                      :class="{
                        loading
                      }"
                      :disabled="loading"
                      @click="selectedAnswer(index)"
                    />
                  </ClientOnly>
                </div>
              </div>
            </div>

            <AProgress :current-step="sectionData.step" :pages="PAGES_COUNT" class="main-banner__progress" />

            <footer class="main-banner__footer">
              <div class="main-banner__actions">
                <AButton
                  :disabled="sectionData.step === 1"
                  variant="secondary-outline"
                  class="main-banner__action prev"
                  @click="subSwiperPrev()"
                  >Назад</AButton
                >
              </div>

              <span class="main-banner__steps">Шаг {{ sectionData.step }}/{{ PAGES_COUNT }}</span>
            </footer>
          </div>
        </div>
        <div class="swiper-slide">
          <div class="main-banner__container">
            <p v-if="!authStore.isAuth" class="main-banner__message">Еще немного и я смогу показать результаты...</p>
            <template v-if="sectionData.isSuccess">
              <div class="main-banner__ready">Готово!</div>
              <div class="main-banner__question">
                <template v-if="sectionData.counts.total || sectionData.counts.totalPrograms">
                  Я подобрал
                  {{
                    useDeclineWord(
                      sectionData.counts.total,
                      selectedData[0].slug === 'college'
                        ? ['колледж', 'колледжа', 'колледжей']
                        : ['вуз', 'вуза', 'вузов']
                    )
                  }}
                  и
                  {{
                    useDeclineWord(sectionData.counts.totalPrograms, [
                      'образовательную программу.',
                      'образовательные программы.',
                      'образовательных программ.'
                    ])
                  }}
                  Отправить результат в личный кабинет?
                </template>
                <template v-else
                  >Я не нашел программ в г. {{ selectedData[1]?.name }}. Отправить результат по всей России в личный
                  кабинет?</template
                >
              </div>
            </template>
            <div v-else class="main-banner__question">
              Вы превысили лимит запросов кода подтверждения на номер. Повторите попытку через 1 час.
            </div>

            <template v-if="!authStore.isAuth">
              <form class="main-banner__form">
                <AInput
                  v-model="sectionData.phone"
                  v-maska="'+7 (###) ###-##-##'"
                  name="phone"
                  placeholder="Телефон"
                  class="main-banner__input"
                  @focus="focusInput"
                  @input="changeInput"
                />

                <AButton
                  :disabled="sectionData.phone?.length !== 18 || !sectionData.isApprove"
                  class="main-banner__send"
                  @click="sendForm"
                  >Получить</AButton
                >
              </form>

              <ACheckbox
                v-model="sectionData.isApprove"
                class="main-banner__checkbox"
                label-text="Даю согласие на обработку персональных данных, согласен на получение
               информационных сообщений и соглашаюсь с
               <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
              />

              <AButton variant="secondary-outline" class="main-banner__action prev" @click="handleBackToForm"
                >Назад</AButton
              >
            </template>
            <AButton v-else class="main-banner__send link" @click="handleGoToProfile">Личный кабинет</AButton>
          </div>
        </div>
        <div class="swiper-slide">
          <div class="main-banner__container">
            <p class="main-banner__message">Еще немного и я смогу показать результаты...</p>
            <div class="main-banner__number main-banner__number-text">Подтвердите номер</div>
            <div class="main-banner__number">{{ sectionData.phone }}</div>
            <div class="main-banner__number-description">Мы отправили смс сообщение с кодом подтверждения на номер</div>

            <div class="main-banner__otp-wrapper">
              <AOtpInput
                v-model="phoneCode"
                :invalid="isInvalidCode"
                :use-autofocus="sectionData.isFocusOtpInput"
                class="main-banner__otp"
              />

              <AButton
                class="main-banner__otp-button"
                :label="`Запросить код повторно${formattedTime}`"
                :disabled="totalSeconds !== 0 || !sectionData.isSuccess"
                @click="sendForm"
              />
            </div>

            <AButton variant="secondary-outline" class="main-banner__action prev" @click="handleBack">Назад</AButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AInput from '~/components/_ui/a-input.vue';
import AOtpInput from '~/components/_ui/a-otp-input.vue';
import AProgress from '~/components/_ui/a-progress.vue';
import ARadioGroup from '~/components/_ui/a-radio-group.vue';
import { useOtpAuth } from '@/composables/useOtpAuth';
import { FORMS, ORGANIZATION_TYPE, LEVELS, COLLEGE_BASE } from '~/shared/constants';
import {
  useApiCities,
  useApiDirections,
  useApiPostAuthWithOpts,
  useApiPostAuthCode,
  useApiMainListingPage,
  useApiPutUser,
  useApiUser
} from '@/composables/api/';
import IconSearchModal from '~/components/_icons/IconSearchModal.vue';
import { useThrottleFn } from '@vueuse/core';
import { useSwiperBase } from '~/composables/useSwiperBase';

const props = defineProps({
  isGlobal: {
    type: Boolean,
    default: false
  }
});

const sectionData = reactive({
  currentSlideIndex: 0,
  step: 1,
  search: null,
  phone: null,
  isApprove: false,
  isSuccess: true,
  isFirstSlider: true,
  isEndQuestions: false,
  isFocusOtpInput: false,
  counts: {
    total: 0,
    totalPrograms: 0
  }
});

// Объявляем функции обработки событий перед их использованием
const subSlideChange = (swiperInstance) => {
  if (!swiperInstance) return;

  const { activeIndex } = swiperInstance;
  sectionData.currentSlideIndex = activeIndex + 1;
  sectionData.step = sectionData.currentSlideIndex;

  // Вызываем convertAnswers при переходе на последний слайд (шаг "Готово!")
  if (sectionData.step === PAGES_COUNT && sectionData.isEndQuestions) {
    convertAnswers();
  }
};

const mainSlideChange = (swiperInstance) => {
  if (!swiperInstance) return;

  const { activeIndex } = swiperInstance;
};

// Helper function to create swiper instance with custom naming
const createSwiper = (options = {}) =>
  useSwiperBase({
    slidesPerView: 1,
    allowTouchMove: false,
    ...options
  });

const {
  containerRef,
  swiper: swiper,
  slideNext: swiperNext,
  slidePrev: swiperPrev,
  slideTo: swiperSlideTo,
  isInitialized: isMainSwiperInitialized
} = createSwiper({
  on: {
    slideChange: mainSlideChange
  }
});

const {
  containerRef: containerSubSwiperRef,
  swiper: subSwiper,
  slideNext: subSwiperNext,
  slidePrev: subSwiperPrev,
  isInitialized: isSubSwiperInitialized
} = createSwiper({
  on: {
    slideChange: subSlideChange
  }
});

const PAGES_COUNT = 5;
const DEFAULT_INPUT = '+7 (';
const indexStore = useIndexStore();
const authStore = useAuthStore();
const { setToken } = useToken();
const loading = ref(false);
const timer = ref(null);
const totalSeconds = ref(120);

const formattedTime = computed(() => {
  const mins = Math.floor(totalSeconds.value / 60);
  const secs = totalSeconds.value % 60;
  return totalSeconds.value ? ` (${String(mins).padStart(1, '0')}m ${String(secs).padStart(2, '0')}s)` : '';
});

const stopTimer = () => {
  if (timer.value) {
    clearInterval(timer.value);
    timer.value = null;
  }
};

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

const { mutateAsync: postAuthWithOpts } = useApiPostAuthWithOpts();
const { mutateAsync: putUser } = useApiPutUser();

const citiesParams = ref({
  orderBy: 'sort',
  perPage: 16,
  name: sectionData.search || undefined
});

const directionsParams = ref({ perPage: 'all' });
const citiesQuery = useApiCities(citiesParams);
const directionsQuery = useApiDirections(directionsParams);
const userQuery = useApiUser(true);

const mainListingParams = ref({});
const shouldFetchListing = computed(() => Object.keys(mainListingParams.value).length > 0);
const mainListingQuery = useApiMainListingPage(mainListingParams, shouldFetchListing);

const selectedData = shallowReactive(
  useCreateRange(5).reduce((acc, _, idx) => {
    acc[idx] = null;

    return acc;
  }, {})
);

const convertAnswers = async () => {
  const params = { type: 0, city_slug: 1, level_slug: 2, direction_slug: 3, form_slug: 4 };

  if (selectedData[0]?.slug === 'college') {
    delete params.level_slug;
    params.base_slug = 2;
  }

  for (const key in params) {
    const index = params[key];
    params[key] = selectedData[index]?.slug || undefined;
  }

  if (params.form_slug === 'default') delete params.form_slug;

  mainListingParams.value = { ...params, perPage: 1, page: 1 };

  await mainListingQuery.refetch();
  const meta = mainListingQuery.data.value?.meta || {};
  sectionData.counts = {
    total: meta.total,
    totalPrograms: meta.total_programs
  };
  const newParams = { ...params, organization_type: params.type, type: undefined };
  delete newParams.type;

  return newParams;
};

const {
  code: phoneCode,
  isInvalid: isInvalidCode,
  reset: resetOtp
} = useOtpAuth({
  requireFullCode: true,

  postAuthWithOpts,

  setToken,

  getCid: () => indexStore,

  getPhone: () => sectionData.phone,

  getDevice: () => useCookie('viewport'),

  getUrl: () => location.href,

  onSuccess: async () => {
    stopTimer();
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_footer_success');
    const params = await convertAnswers();
    // Получаем актуальные данные пользователя
    await userQuery.refetch();
    const currentUser = userQuery.data.value;
    // Объединяем существующие данные пользователя с параметрами квиза
    const body = currentUser ? { ...currentUser, ...params } : params;
    delete body.extra;
    delete body.created_at;
    delete body.id;

    for (const key in body) {
      if (typeof body[key] === 'object' && body[key] !== null) {
        body[key] = body[key].slug;
      }
      if (!body[key]) delete body[key];
    }

    const updatedUser = await putUser(body);
    if (updatedUser) {
      authStore.user = updatedUser;
    }
    await navigateTo('/profile/personal/');
  }
});

const handleBack = () => {
  swiperPrev();
  sectionData.isEndQuestions = true;

  if (sectionData.isFocusOtpInput) {
    sectionData.isFocusOtpInput = false;
    resetOtp();
  } else if (phoneCode.value !== null) {
    resetOtp();
  }
};

const handleStartQuiz = () => {
  sectionData.isFirstSlider = false;
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_footer_start');
};
const handleBackToForm = () => {
  swiperPrev();
  sectionData.isEndQuestions = false;

  // Возвращаемся к предыдущему вопросу в subSwiper
  if (sectionData.step > 1) {
    subSwiperPrev();
    sectionData.step--;
  }
};

const cities = computed(() => citiesQuery.data.value || []);
const directions = computed(() => directionsQuery.data.value || []);

const handleInputSearch = useDebounce(() => {
  citiesParams.value.name = sectionData.search || undefined;
}, 1000);

const focusInput = (value) => {
  if (value && !sectionData.phone) {
    sectionData.phone = DEFAULT_INPUT;
  }
  if (!value && sectionData.phone === DEFAULT_INPUT) {
    sectionData.phone = null;
  }
};

const changeInput = (value) => {
  if (value.length < 4) {
    sectionData.phone = DEFAULT_INPUT;
  }
};

const userEducAnswers = computed(() => {
  if (selectedData[0]?.slug === 'college') {
    return { question: 'Укажи текущий уровень образования:', answers: COLLEGE_BASE };
  }

  return { question: 'Укажи желаемый уровень образования:', answers: LEVELS };
});

const slides = computed(() => [
  { question: 'Какой тип учебного заведения тебя интересует?', answers: ORGANIZATION_TYPE },
  { question: 'В каком городе ты хотел (а) бы учиться?', answers: cities.value || [] },
  userEducAnswers.value,
  { question: 'Какое направление обучения тебя интересует?', answers: directions.value },
  { question: 'Какой формат обучения тебе подходит?', answers: FORMS }
]);

const handleGoToProfile = async () => {
  if (authStore.isAuth) {
    const params = await convertAnswers();
    // Объединяем существующие данные пользователя с параметрами квиза
    const body = { ...authStore.user, ...params };
    delete body.extra;
    delete body.created_at;
    delete body.id;

    for (const key in body) {
      if (typeof body[key] === 'object' && body[key] !== null) {
        body[key] = body[key].slug;
      }
      if (!body[key]) delete body[key];
    }

    const updatedUser = await putUser(body);
    if (updatedUser) {
      authStore.user = updatedUser;
    }
  }
  await navigateTo('/profile/personal/');
};

const selectedAnswer = useThrottleFn(async (index) => {
  if (index === 0 && selectedData[2]) {
    selectedData[2] = null;
  }

  await nextTick();

  if (!isSubSwiperInitialized.value || !subSwiper.value) {
    return;
  }

  if (index === PAGES_COUNT - 1 && selectedData[index]) {
    sectionData.isEndQuestions = true;
    // Вызываем convertAnswers перед переходом на слайд "Готово!"
    await convertAnswers();
    swiperNext();
    return;
  }

  subSwiperNext();
}, 500);

const getTitleAnswers = () => {
  const [type, city, level, direction, form] = Object.values(selectedData);

  return [
    city && `Город: ${city.name}`,
    form && `форма: ${form.name}`,
    level && `база поступления: ${level.name}`,
    direction && `направление: ${direction.name}`,
    type && `тип организации: ${type.name}`
  ]
    .filter(Boolean)
    .join(', ');
};

const { mutateAsync: postAuthCode } = useApiPostAuthCode();

const sendUserCode = async () => {
  const answers = getTitleAnswers();
  const device = useCookie('viewport');

  const sourceParams = computed(() => ({ form_type: 'quiz', organization_name: '', answers }));

  const body = {
    phone: sectionData.phone,
    cid: indexStore.cid,
    action: 'login',
    url: location.href,
    city: indexStore.city?.name || 'Россия',
    device: device.value,
    ...sourceParams.value
  };

  return await postAuthCode(body);
};

const sendForm = async () => {
  if (sectionData.isSuccess) {
    const payload = await sendUserCode();
    swiperNext();

    if (payload?.success) {
      ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_footer_send');
      totalSeconds.value = 120;
      startTimer();
      swiperNext();
      sectionData.isEndQuestions = false;
      sectionData.isFocusOtpInput = true;
      resetOtp();
      return;
    }

    sectionData.isSuccess = false;
  }
};

onUnmounted(() => {
  stopTimer();
});
</script>

<style lang="scss">
.main-banner {
  position: relative;
  padding: to-rem(24) to-rem(16);
  background-color: var(--base-blue);
  margin-inline: to-rem(-16);
  color: var(--base-white);
  min-height: to-rem(563);
  height: auto;
  overflow: hidden;

  @media (min-width: 380px) {
    min-height: fit-content;
  }

  &.is-global {
    margin-inline: 0;
    padding-left: 0;
    padding-right: 0;

    .main-banner__content,
    .main-banner__container {
      padding-left: var(--layout-padding);
      padding-right: var(--layout-padding);
    }

    .main-banner__button {
      margin-left: var(--layout-padding);
      margin-right: var(--layout-padding);
    }
  }

  @media (min-width: 600px) {
    height: to-rem(343);
    margin-inline: 0;
    border-radius: var(--border-radius-x4);
    padding: to-rem(24);
    width: 100%;
  }

  @media (min-width: 1024px) {
    height: to-rem(343);
    margin-inline: 0;
    border-radius: var(--border-radius-x4);
    padding: to-rem(24);
    width: 100%;
  }

  &.height {
    @media (min-width: 600px) {
      height: auto;
      min-height: to-rem(343);
    }
  }
  &.first-slide {
    height: to-rem(450);

    @media (min-width: 600px) {
      height: to-rem(343);
    }
  }

  &__robot {
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 1;
    width: to-rem(320);
    height: auto;

    @media (min-width: 600px) {
      width: 60%;
    }

    @media (min-width: 1024px) {
      height: 100%;
      object-fit: contain;
    }
  }

  &__bg {
    overflow: hidden;
    position: absolute;
    object-fit: cover;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__bolder-text {
    position: relative;
    z-index: 2;
    font-weight: 800;
    font-size: to-rem(48);
    line-height: to-rem(54);
    margin-bottom: to-rem(16);
    min-height: to-rem(54);

    @media (min-width: 600px) {
      font-size: to-rem(56);
      line-height: to-rem(63);
      margin-bottom: to-rem(24);
      min-height: to-rem(63);
    }
  }

  &__description {
    position: relative;
    z-index: 2;
    font-weight: 700;
    font-size: to-rem(18);
    line-height: to-rem(24);
    min-height: to-rem(48);

    @media (min-width: 600px) {
      font-size: to-rem(22);
      line-height: to-rem(28);
      width: 49%;
      min-height: to-rem(56);
    }
  }

  &__button {
    position: relative;
    z-index: 2;
    margin-top: to-rem(50);
    min-height: to-rem(48);
    width: 100%;

    @media (min-width: 600px) {
      margin-top: to-rem(75);
      width: to-rem(260);
    }
  }

  &__swiper {
    height: 100%;
    width: 100%;
    overflow: hidden;
    position: relative;

    .swiper-wrapper {
      display: flex;
      position: relative;
      width: 100%;
      height: 100%;
      z-index: 1;
      transition-property: transform;
      box-sizing: content-box;
    }

    &-sub {
      height: to-rem(350);
      width: 100%;
      overflow: hidden;

      .swiper-wrapper {
        height: to-rem(350);
        width: 100%;
      }

      .swiper-slide {
        height: to-rem(350);
        width: 100%;
      }

      @media (min-width: 600px) {
        height: to-rem(160);
        display: flex;
        flex-direction: column;

        .swiper-wrapper {
          height: to-rem(160);
          width: 100%;
        }

        .swiper-slide {
          height: to-rem(160);
          display: flex;
          flex-direction: column;
        }
      }

      @media (min-width: 768px) {
        height: 100%;

        .swiper-wrapper {
          height: 100%;
          width: 100%;
        }

        .swiper-slide {
          height: 100%;
        }
      }
    }
  }

  .swiper-slide {
    flex-shrink: 0;

    width: 100%;

    height: auto;

    position: relative;

    display: flex;

    flex-direction: column;

    &:first-child {
      opacity: 1;

      width: 100% !important;

      background-color: var(--base-white);

      border-radius: var(--border-radius-x3);
    }

    &:not(:first-child) {
      width: 100%;

      border-radius: var(--border-radius-x3);

      background-color: var(--base-white);

      @media (min-width: 600px) {
        height: 100%;
      }
    }
  }

  // Скрываем swiper до инициализации, когда показываем первый слайд
  &.first-slide .main-banner__swiper {
    visibility: hidden;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
  }

  // Показываем swiper после инициализации (класс first-slide убирается)
  &:not(.first-slide) .main-banner__swiper {
    visibility: visible;
    position: relative;
    pointer-events: auto;
  }

  &__content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    min-height: to-rem(150);

    @media (min-width: 600px) {
      min-height: to-rem(180);
    }
  }

  &__container {
    display: flex;
    flex-direction: column;
    border-radius: var(--border-radius-x3);
    padding: to-rem(16);
    height: auto;
    box-sizing: border-box;

    @media (min-width: 600px) {
      height: 100%;
    }
  }

  &__send {
    &.link {
      width: max-content;
    }
  }

  &__message {
    font-weight: 500;
    color: var(--base-gray-80);
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(12);

    @media (min-width: 600px) {
      flex-shrink: 0;
    }

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
    }
  }

  &__question {
    font-weight: 700;
    color: var(--base-black);
    margin-bottom: to-rem(16);
    font-size: to-rem(20);
    line-height: to-rem(26);

    @media (min-width: 600px) {
      flex-shrink: 0;
    }

    @media (min-width: 768px) {
      font-size: to-rem(26);
      line-height: to-rem(32);
    }
  }

  &__search {
    flex: none;
    width: 100%;
    margin-bottom: to-rem(10);

    @media (min-width: 600px) {
      flex-shrink: 0;
    }

    .a-input__container .a-input__textfield {
      height: to-rem(40);
    }
  }

  &__steps {
    color: var(--base-gray-40);
  }

  &__answers {
    &.a-radio-group {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: to-rem(8);
      margin-bottom: to-rem(20);
      overflow-y: auto;
      padding-right: to-rem(10);
      max-height: to-rem(230);

      @media (min-width: 600px) {
        flex: 1;
        min-height: 0;
        max-height: to-rem(120);
      }

      @media (min-width: 768px) {
        display: grid;
        grid-template-columns: 1fr 1fr;
        max-height: to-rem(88);
      }

      @include block-scroll;

      .a-radio-group__item {
        height: to-rem(40);
        flex-shrink: 0;
      }
    }

    &.loading {
      opacity: 0.5;
      pointer-events: none;
    }
  }

  &__progress {
    margin-top: auto;
    margin-bottom: to-rem(16);
    flex: none;
  }

  &__actions {
    display: flex;
    gap: to-rem(8);
  }

  &__action {
    box-sizing: border-box;
    height: to-rem(48);

    &.prev {
      margin-top: auto;
      border: to-rem(1) solid var(--base-gray-20);
      background-color: transparent;
      width: max-content;

      &:hover {
        background-color: var(--base-gray-10);
      }
    }
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__ready {
    color: var(--base-blue);
    font-weight: 800;
    font-size: to-rem(34);
    line-height: to-rem(40);
    margin-bottom: to-rem(8);
  }

  &__form {
    width: 100%;
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    gap: to-rem(8);
    margin-bottom: to-rem(12);

    @media (min-width: 768px) {
      flex-direction: row;
    }

    .a-input,
    button {
      @media (min-width: 768px) {
        flex: 1;
      }
    }
  }

  &__checkbox {
    border: none;
    margin-bottom: to-rem(12);
    background-color: transparent;
    padding: 0;

    @media (max-width: 599px) {
      margin-bottom: to-rem(12);
    }

    &:hover {
      background-color: transparent;
    }

    .a-checkbox__box {
      border-radius: var(--border-radius-x1);
      margin-right: to-rem(8);
      width: to-rem(16);
      height: to-rem(16);

      @media (min-width: 768px) {
        width: to-rem(24);
        height: to-rem(24);
      }
    }

    .a-checkbox__label-text {
      font-weight: 400;

      @media (min-width: 768px) {
        font-size: to-rem(14);
        line-height: to-rem(22);
      }
    }
  }

  &__number {
    color: var(--base-blue);
    font-weight: 700;
    font-size: to-rem(26);
    line-height: to-rem(32);
    margin-bottom: to-rem(16);

    &-text {
      color: var(--base-black);
      margin-bottom: to-rem(8);
    }

    &-description {
      font-weight: 700;
      color: var(--base-black);
      font-size: to-rem(18);
      line-height: to-rem(24);
      margin-bottom: to-rem(12);
    }
  }

  &__otp {
    flex: 1;

    &-wrapper {
      display: flex;
      justify-content: space-between;
      flex-direction: column;
      gap: to-rem(20);

      @media (min-width: 768px) {
        flex-direction: row;
      }
    }

    &-button {
      @media (min-width: 768px) {
        flex: 1;
      }
    }
  }
}
</style>
