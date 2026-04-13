<template>
  <div class="quiz-inline" :class="{ 'quiz-inline--final': isFinished, 'quiz-inline--final-step': isFinalStep }">
    <NuxtImg src="/images/quiz_list.webp" alt="Bg" class="quiz-inline__bg" loading="lazy" />
    <div class="quiz-inline__overlay"></div>

    <div class="quiz-inline__header">
      <div class="quiz-inline__header-content">
        <template v-if="isFinalStep">
          <h3 class="quiz-inline__title">Мы подобрали вам программу обучения</h3>
          <p class="quiz-inline__subtitle">
            Оставьте заявку и получите бесплатную консультацию представителя учебного заведения
          </p>
        </template>
        <template v-else>
          <h3 class="quiz-inline__title">Подобрать программу обучения</h3>
          <p class="quiz-inline__subtitle">
            Онлайн консультация по выбору вуза и программы обучения. Оцените свои шансы!
          </p>
        </template>
      </div>
    </div>

    <div class="quiz-inline__card">
      <template v-if="step.current === 1">
        <h4 class="quiz-inline__question">Подобрать программу обучения в городе</h4>
        <AInput
          v-model="sectionData.search"
          placeholder="Выберите город"
          class="quiz-inline__search"
          @input="handleInputSearch"
        >
          <template #prepend>
            <IconSearchModal class="quiz-inline__search-icon" />
          </template>
        </AInput>
        <div class="quiz-inline__options quiz-inline__options--cities">
          <button
            v-for="city in cities"
            :key="city.id"
            class="quiz-inline__option"
            :class="{ 'quiz-inline__option--selected': sectionData.cityItem?.id === city.id }"
            @click="selectCity(city)"
          >
            <span class="quiz-inline__radio">
              <span v-if="sectionData.cityItem?.id === city.id" class="quiz-inline__radio-inner"></span>
            </span>
            <span class="quiz-inline__option-label">{{ city.name }}</span>
          </button>
        </div>
      </template>

      <template v-else-if="step.current < stepTotal">
        <h4 class="quiz-inline__question">{{ currentQuestion?.content }}</h4>
        <div class="quiz-inline__options" :class="{ 'quiz-inline__options--horizontal': !isMobile }">
          <button
            v-for="answer in currentQuestion?.answers"
            :key="answer.id"
            class="quiz-inline__option"
            :class="{ 'quiz-inline__option--selected': selectedAnswer[questionIdx]?.id === answer.id }"
            @click="selectAnswer(answer)"
          >
            <span class="quiz-inline__radio">
              <span v-if="selectedAnswer[questionIdx]?.id === answer.id" class="quiz-inline__radio-inner"></span>
            </span>
            <span class="quiz-inline__option-label">{{ answer.content }}</span>
          </button>
        </div>
      </template>

      <template v-else-if="isFinalStep">
        <div class="quiz-inline__form-row">
          <AInput
            v-model="sectionData.phone"
            v-maska="'+7 (###) ###-##-##'"
            placeholder="Введите телефон"
            class="quiz-inline__phone"
            @keyup="handleInputPhone"
          />
          <AButton
            :disabled="!sectionData.approve || sectionData.phone.length !== 18"
            class="quiz-inline__submit"
            label="Отправить"
            @click="sendData"
          />
        </div>
        <ACheckbox
          v-model="sectionData.approve"
          class="quiz-inline__checkbox quiz-inline__checkbox--final"
          :label-text="agreementText"
        />
      </template>

      <template v-else-if="isFinished">
        <div class="quiz-inline__success">
          <template v-if="isRateLimited">
            <h4 class="quiz-inline__success-title">Лимит исчерпан.</h4>
            <p class="quiz-inline__success-text">Попробуйте оставить заявку завтра.</p>
          </template>
          <template v-else>
            <h4 class="quiz-inline__success-title">Спасибо!</h4>
            <p class="quiz-inline__success-text">
              Ваша заявка отправлена.<br />
              Мы позвоним вам в ближайшее время
            </p>
          </template>
        </div>
      </template>

      <div v-if="!isFinished && step.current < stepTotal" class="quiz-inline__footer">
        <div class="quiz-inline__progress">
          <p class="quiz-inline__progress-text">{{ step.current }} вопрос из {{ stepTotal }}</p>
          <AProgress :current-step="step.current" :pages="stepTotal" />
        </div>
        <div class="quiz-inline__actions">
          <AButton
            :disabled="step.current === 1"
            class="quiz-inline__back"
            label="Назад"
            variant="tertiary"
            @click="goBack"
          />
          <AButton
            v-if="step.current < stepTotal"
            :disabled="!canProceed"
            class="quiz-inline__next"
            label="Далее"
            variant="quaternary"
            @click="goNext"
          />
          <AButton
            v-else
            :disabled="!sectionData.approve || sectionData.phone.length !== 18"
            class="quiz-inline__next"
            label="Отправить"
            variant="quaternary"
            @click="sendData"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AInput from '~/components/_ui/a-input.vue';
import AProgress from '~/components/_ui/a-progress.vue';
import IconSearchModal from '~/components/_icons/IconSearchModal.vue';
import { useApiQuiz, useApiCities, useApiPutQuizData } from '@/composables/api/';
import { useIndexStore } from '~/store/index';
import { useTimeoutFn } from '@vueuse/core';

const agreementText =
  // eslint-disable-next-line max-len
  'Я даю согласие на обработку персональных данных, согласен на получение информационных рассылок и соглашаюсь с <a href="/files/privacy_policy.pdf" target="_blank">Политикой конфиденциальности</a>';

const storeIndex = useIndexStore();
const viewport = useViewport();

const sectionData = reactive({
  search: null,
  phone: '+7 (',
  approve: false,
  cityItem: null,
  answers: []
});

const selectedAnswer = reactive({});
const questionIdx = ref(0);
const isFinished = ref(false);
const isRateLimited = ref(false);

const isMobile = computed(() => !viewport.isGreaterThan('tablet'));

const quizParams = ref({
  'filters[organization_type]': storeIndex.path === 'ssuz' ? 'college' : 'university'
});

const quizQuery = useApiQuiz('list_item', quizParams);
await quizQuery.suspense();

const data = computed(() => quizQuery.data.value);
const quizId = ref(null);
const copyQuestions = ref([]);

watch(
  data,
  (newData) => {
    if (newData?.quiz?.questions) {
      const questions = toRaw(newData.quiz.questions);
      copyQuestions.value = questions.map((item) => ({
        ...item,
        answers: item.answers?.map((el) => ({ id: el.id, content: el.content })) || []
      }));
      quizId.value = newData.quiz.id;
    }
  },
  { immediate: true }
);

const citiesParams = ref({
  orderBy: 'sort',
  perPage: 10,
  name: sectionData.search || undefined
});

const citiesQuery = useApiCities(citiesParams);
await citiesQuery.suspense();

const cities = computed(() => citiesQuery.data.value || []);

const refreshCities = () => {
  citiesQuery.refetch();
};

const stepTotal = computed(() => (copyQuestions.value?.length || 0) + 2);
const isFinalStep = computed(() => step.current === stepTotal.value && !isFinished.value);
const step = reactive({
  current: 1
});

const currentQuestion = computed(() => copyQuestions.value[questionIdx.value]);

const canProceed = computed(() => {
  if (step.current === 1) {
    return !!sectionData.cityItem;
  }
  return !!selectedAnswer[questionIdx.value];
});

const handleInputSearch = useDebounce(() => {
  citiesParams.value.name = sectionData.search || undefined;
  refreshCities();
}, 500);

const handleInputPhone = (event) => {
  if (event.target.value.length < 4) {
    sectionData.phone = '+7 (';
  }
};

const selectCity = (city) => {
  sectionData.cityItem = city;
};

const selectAnswer = (answer) => {
  selectedAnswer[questionIdx.value] = answer;
};

const goNext = () => {
  if (!canProceed.value) return;

  if (step.current === 1) {
    // Город выбран, переходим к первому вопросу
    step.current++;
    questionIdx.value = 0;
  } else if (step.current < stepTotal.value - 1) {
    // Сохраняем ответ и переходим к следующему вопросу
    sectionData.answers[questionIdx.value] = {
      question: currentQuestion.value?.content,
      ...selectedAnswer[questionIdx.value]
    };
    step.current++;
    questionIdx.value++;
  } else {
    // Переходим к шагу ввода телефона
    sectionData.answers[questionIdx.value] = {
      question: currentQuestion.value?.content,
      ...selectedAnswer[questionIdx.value]
    };
    step.current++;
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_inline_try_send');
  }
};

const goBack = () => {
  if (step.current === 1) return;

  step.current--;

  if (step.current === 1) {
    questionIdx.value = 0;
    sectionData.cityItem = null;
  } else {
    questionIdx.value--;
  }
};

const leadData = computed(() => {
  let result = '';
  sectionData.answers.forEach((item, index, array) => {
    result += item.question + ': ' + item.content + `${index < array.length - 1 ? ', ' : ''} `;
  });
  return `Город: ${sectionData.cityItem?.name}, ${result}`;
});

const { mutateAsync: putQuizData } = useApiPutQuizData();

const resetQuiz = () => {
  isFinished.value = false;
  isRateLimited.value = false;
  step.current = 1;
  questionIdx.value = 0;
  sectionData.search = null;
  sectionData.phone = '+7 (';
  sectionData.approve = false;
  sectionData.cityItem = null;
  sectionData.answers = [];
  Object.keys(selectedAnswer).forEach((key) => {
    selectedAnswer[key] = null;
  });
};

const { start: startReset } = useTimeoutFn(resetQuiz, 4000, { immediate: false });

const sendData = async () => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_inline_try_send');

  const body = {
    content: leadData.value,
    phone: sectionData.phone,
    url: window.location.href
  };
  const params = {
    utm_medium: 'quiz_listing',
    utm_source: 'portfolio_demo',
    city: storeIndex.city?.name || storeIndex.subject?.name
  };

  const payload = await putQuizData({ quizId: quizId.value, body, params });

  if (payload instanceof Error) {
    console.error(payload);
    isFinished.value = true;
  } else if (payload?.statusCode === 429) {
    isRateLimited.value = true;
    isFinished.value = true;
  } else {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_inline_success');
    isFinished.value = true;
  }

  startReset();
};
</script>

<style lang="scss" scoped>
.quiz-inline {
  position: relative;
  overflow: hidden;
  border-radius: var(--border-radius-x2);
  background: var(--base-blue);

  &--final {
    .quiz-inline__card {
      padding-top: to-rem(32);
      padding-bottom: to-rem(32);
    }
  }

  &--final-step {
    .quiz-inline__card {
      background: transparent;
      padding: to-rem(16);

      @media (min-width: 768px) {
        padding: to-rem(24);
        margin: 0;
      }
    }

    .quiz-inline__checkbox--final {
      :deep(.a-checkbox__label-text) {
        color: var(--base-white);
        opacity: 0.7;
      }
    }
  }

  &__bg {
    overflow: hidden;
    position: absolute;
    object-fit: cover;
    object-position: right;
    inset: 0;
    width: 100%;
    height: 40%;

    @media (min-width: 768px) {
      object-position: 50% 50%;
      object-fit: contain;
      height: auto;
    }
  }

  &__overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  &__header {
    position: relative;
    z-index: 2;
    padding: to-rem(32) to-rem(16);
    color: var(--base-white);

    @media (min-width: 768px) {
      padding: to-rem(40) to-rem(32);
    }
  }

  &__header-content {
    position: relative;
  }

  &__title {
    font-family: Roboto, sans-serif;
    font-size: to-rem(22);
    font-weight: 700;
    line-height: to-rem(28);
    margin-bottom: to-rem(8);
  }

  &__subtitle {
    font-family: Roboto, sans-serif;
    font-size: to-rem(14);
    font-weight: 600;
    line-height: to-rem(22);
    opacity: 0.9;
    max-width: to-rem(480);
  }

  &__card {
    position: relative;
    z-index: 2;
    background: var(--base-white);
    padding: to-rem(24) to-rem(16);
    border-radius: var(--border-radius-x2);
    margin: 0 to-rem(16) to-rem(16);

    @media (min-width: 768px) {
      padding: to-rem(32) to-rem(24);
    }
  }

  &__question {
    font-family: Roboto, sans-serif;
    font-size: to-rem(18);
    font-weight: 700;
    line-height: to-rem(24);
    color: var(--base-black);
    margin-bottom: to-rem(20);
  }

  &__form-row {
    display: flex;
    flex-direction: column;
    gap: to-rem(10);
    margin-bottom: to-rem(16);

    @media (min-width: 768px) {
      flex-direction: row;
      gap: to-rem(10);
    }
  }

  &__search {
    margin-bottom: to-rem(16);
  }

  &__search-icon {
    width: to-rem(20);
    height: to-rem(20);
    color: var(--base-gray-60);
  }

  &__options {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);
    margin-bottom: to-rem(24);
    max-height: to-rem(280);
    overflow-y: auto;

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }

    &--horizontal {
      flex-direction: row;
      flex-wrap: wrap;
      gap: to-rem(16);

      @media (min-width: 768px) {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: to-rem(12);
      }

      .quiz-inline__option {
        @media (min-width: 768px) {
          min-width: auto;
          flex: none;
          width: 100%;
        }
      }
    }

    &:not(&--cities) {
      @media (min-width: 768px) and (max-width: 1023px) {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: to-rem(12);

        .quiz-inline__option {
          min-width: auto;
          flex: none;
          width: 100%;
        }
      }
    }

    &--cities {
      max-height: to-rem(200);
    }
  }

  &__option {
    display: flex;
    align-items: center;
    gap: to-rem(12);
    padding: to-rem(14) to-rem(16);
    border: to-rem(1) solid #c5c5e2;
    border-radius: var(--border-radius-x3);
    background: #f7f7fc;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: left;
    width: 100%;

    @media (min-width: 768px) {
      flex: 1;
      min-width: to-rem(140);
    }

    &:hover {
      border-color: var(--base-blue);
      background: rgba(74, 101, 255, 0.04);
    }

    &--selected {
      border-color: var(--base-blue);
      border-width: to-rem(1);
      background: rgba(74, 101, 255, 0.08);

      .quiz-inline__radio {
        border-color: var(--base-blue);

        &-inner {
          background: var(--base-blue);
        }
      }
    }
  }

  &__radio {
    width: to-rem(14);
    height: to-rem(14);
    border: to-rem(1.5) solid var(--base-gray-40);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s ease;

    &-inner {
      width: to-rem(6);
      height: to-rem(6);
      border-radius: 50%;
      background: transparent;
      transition: all 0.2s ease;
    }
  }

  &__option-label {
    font-family: Roboto, sans-serif;
    font-size: to-rem(14);
    font-weight: 400;
    line-height: to-rem(22);
    color: var(--base-black);
  }

  &__phone {
    flex: 1;
    border-radius: var(--border-radius-x2);
  }

  &__submit {
    flex: 1;
    width: 100%;
    min-height: to-rem(48);
    background: #14121e !important;
    color: var(--base-white) !important;
    border: none;
    border-radius: var(--border-radius-x2);
    font-weight: 700;

    &:disabled {
      cursor: not-allowed;
    }
  }

  &__checkbox {
    background: transparent;

    :deep(.a-checkbox__label-text) {
      font-size: to-rem(12);
      line-height: to-rem(18);
      color: var(--base-gray-40);
    }
  }

  &__footer {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
    margin-top: to-rem(8);

    @media (min-width: 768px) {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }

  &__progress {
    flex: 1;

    &-text {
      font-size: to-rem(14);
      line-height: to-rem(22);
      color: var(--base-gray-40);
      margin-bottom: to-rem(8);
    }
  }

  &__actions {
    display: flex;
    gap: to-rem(12);
    justify-content: flex-end;
    margin-top: auto;
  }

  &__back {
    min-width: to-rem(100);
  }

  &__next {
    min-width: to-rem(120);
  }

  &__success {
    text-align: center;
    padding: to-rem(16) 0;

    &-title {
      font-size: to-rem(24);
      font-weight: 700;
      color: var(--base-black);
      margin-bottom: to-rem(12);

      @media (min-width: 768px) {
        font-size: to-rem(28);
      }
    }

    &-text {
      font-size: to-rem(14);
      line-height: to-rem(22);
      color: var(--base-gray-60);

      @media (min-width: 768px) {
        font-size: to-rem(16);
        line-height: to-rem(24);
      }
    }
  }
}
</style>
