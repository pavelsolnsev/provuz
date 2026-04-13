<template>
  <APopup
    :open="props.open"
    :popup-class="`quiz-popup ${step.current === 1 || step.current > stepTotal ? 'wide' : ''}`"
    @close="emit('close')"
  >
    <template v-if="step.current <= stepTotal">
      <ATitle tag="h3" class="quiz-popup__title">{{ currentTitle }}</ATitle>

      <template v-if="step.current === 1">
        <AInput
          v-model="sectionData.search"
          placeholder="Выберите город"
          class="quiz-popup__search"
          @input="handleInputSearch"
        >
          <template #prepend-icon>
            <IconSearchModal />
          </template>
        </AInput>

        <ARadioGroup
          v-model="sectionData.cityItem"
          :options="cities"
          name="name"
          trigger-position="left"
          class="quiz-popup__radios"
          @click="selectedCity(sectionData.cityItem)"
        />
      </template>
      <template v-else-if="step.current === stepTotal">
        <AInput
          v-model="sectionData.phone"
          v-maska="'+7 (###) ###-##-##'"
          placeholder="+ 7 ("
          class="quiz-popup__phone"
          @keyup="handleInputPhone"
        />
        <ACheckbox
          v-model="sectionData.approve"
          class="quiz-popup__checkbox"
          label-text="Даю согласие на обработку персональных данных, согласен на получение
           информационных сообщений и соглашаюсь с
           <a href='/files/privacy_policy.pdf' target='_blank'>Политикой конфиденциальности</a>"
        />

        <AButton
          :disabled="!sectionData.approve || sectionData.phone.length !== 18"
          class="quiz-popup__button-send"
          label="Отправить"
          variant="secondary"
          @click="sendData"
        />
      </template>
      <template v-else>
        <ARadioGroup
          v-if="copyQuestions[questionIdx]"
          :model-value="selectedAnswer[questionIdx] || null"
          :options="copyQuestions[questionIdx].answers"
          name="name"
          trigger-position="left"
          class="quiz-popup__radios"
          @update:model-value="handleQuestionSelect"
        />
      </template>

      <footer class="quiz-popup__footer">
        <div class="quiz-popup__steps">
          <p class="quiz-popup__step-title">Шаг {{ step.current }} из {{ stepTotal }}</p>

          <AProgress :current-step="step.current" :pages="pages" />
        </div>

        <AButton
          :disabled="step.current === 1"
          class="quiz-popup__button"
          label="Назад"
          variant="tertiary"
          @click="selectedQuestions(null, false)"
        >
          <template #prepend-icon>
            <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0.595273 6L6.24902 0.346252L7.30277 1.4L3.45277 5.25L12.999 5.25L12.999 6.75L3.45277 6.75L7.30277 10.6L6.24902 11.6538L0.595273 6Z"
                fill="#1C1B1F"
              />
            </svg>
          </template>
        </AButton>
      </footer>
    </template>
    <template v-else>
      <template v-if="isRateLimited">
        <ATitle tag="h2" class="quiz-popup__thanks-title">Лимит исчерпан.</ATitle>
        <p class="quiz-popup__thanks-description">Попробуйте оставить заявку завтра.</p>
      </template>
      <template v-else>
        <ATitle tag="h2" class="quiz-popup__thanks-title">Спасибо!</ATitle>
        <p class="quiz-popup__thanks-description">
          Ваша заявка отправлена.<br />
          Мы позвоним вам в ближайшее время
        </p>
      </template>
    </template>
  </APopup>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ACheckbox from '~/components/_ui/a-checkbox.vue';
import AInput from '~/components/_ui/a-input.vue';
import APopup from '~/components/_ui/a-popup.vue';
import AProgress from '~/components/_ui/a-progress.vue';
import ARadioGroup from '~/components/_ui/a-radio-group.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiQuiz, useApiCities, useApiPutQuizData } from '@/composables/api/';
import { useTimeoutFn } from '@vueuse/core';
import IconSearchModal from '~/components/_icons/IconSearchModal.vue';

const storeIndex = useIndexStore();
const sectionData = reactive({
  search: null,
  phone: '+7 (',
  approve: false,
  cityItem: null,
  answers: []
});
const selectedAnswer = reactive({ 0: null });
const questionIdx = ref(0);

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      // Reset state when opening the popup
      sectionData.search = null;
      sectionData.phone = '+7 (';
      sectionData.approve = false;
      sectionData.cityItem = null;
      sectionData.answers = [];

      Object.keys(selectedAnswer).forEach((key) => {
        selectedAnswer[key] = null;
      });

      questionIdx.value = 0;
      step.current = 1;
      isRateLimited.value = false;
    }
  }
);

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
      copyQuestions.value = questions.map((item) => {
        const question = { ...item };
        if (question.answers?.length) {
          question.answers = changedQuestion(question);
        }
        return question;
      });

      quizId.value = newData.quiz.id;
    }
  },
  { immediate: true }
);

const citiesParams = ref({
  orderBy: 'sort',
  perPage: 16,
  name: sectionData.search || undefined
});

const citiesQuery = useApiCities(citiesParams);
await citiesQuery.suspense();

const cities = computed(() => citiesQuery.data.value || []);
const refreshCities = () => {
  citiesQuery.refetch();
};

const pages = computed(() => copyQuestions.value?.length + 2);
const stepTotal = computed(() => pages.value);
const step = reactive({
  current: 1
});
const isRateLimited = ref(false);

const { start: startClose } = useTimeoutFn(
  () => {
    emit('close');
  },
  4000,
  { immediate: false }
);

const currentTitle = computed(() => {
  // Финальный шаг (ввод телефона)
  if (step.current === stepTotal.value && stepTotal.value > 0) {
    return 'Введите Ваш номер телефона';
  }
  // Первый шаг (выбор города)
  if (step.current === 1) {
    return 'Подобрать программу обучения в городе';
  }
  // Шаги с вопросами
  const questionIdxForCurrentStep = step.current - 2;
  const question = copyQuestions.value[questionIdxForCurrentStep];
  return question?.content || 'Подобрать программу обучения в городе';
});

function changedQuestion(question) {
  return question?.answers.map((el) => ({ id: el.id, name: el.content, slug: el.content }));
}

const handleQuestionSelect = (val) => {
  selectedAnswer[questionIdx.value] = val;
  selectedQuestions(val);
};

const handleInputPhone = (event) => {
  if (event.target.value.length < 4) {
    sectionData.phone = '+7 (';
  }
};

const handleInputSearch = useDebounce(() => {
  citiesParams.value.name = sectionData.search || undefined;
  refreshCities();
}, 1000);

const selectedCity = () => {
  step.current++;
};

const selectedQuestions = (item, isNext = true) => {
  if (isNext) {
    // Защита: если уже на финальном шаге, ничего не делаем
    if (step.current >= stepTotal) {
      return;
    }

    // Проверяем, будет ли следующий шаг финальным
    const nextStep = step.current + 1;
    const isFinalStep = nextStep === stepTotal;

    // Сохраняем ответ для текущего вопроса (только если item не null)
    if (item) {
      selectedAnswer[questionIdx.value] = item;

      sectionData.answers[questionIdx.value] = {
        question: currentTitle.value,
        ...item
      };
    }

    // Если следующий шаг финальный
    if (isFinalStep) {
      step.current++;
      ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_try_send');
      return;
    }

    // Переходим к следующему шагу и вопросу
    step.current++;
    questionIdx.value++;
  } else {
    // Движение назад
    step.current--;

    // Если вернулись на первый шаг
    if (step.current === 1) {
      questionIdx.value = 0;
      return;
    }

    // Переходим к предыдущему вопросу
    questionIdx.value--;
  }
};

const leadData = computed(() => {
  let result = '';

  sectionData.answers.forEach((item, index, array) => {
    result += item.question + ': ' + item.name + `${index < array.length - 1 ? ', ' : ''} `;
  });

  return `Город: ${sectionData.cityItem.name}, ${result}`;
});

const { mutateAsync: putQuizData } = useApiPutQuizData();
const sendData = async () => {
  step.current++;

  const body = {
    content: leadData.value,
    phone: sectionData.phone,
    url: window.location.href
  };
  const params = {
    utm_medium: 'quiz_header',
    utm_source: 'portfolio_demo',
    city: storeIndex.city?.name || storeIndex.subject?.name
  };
  const payload = await putQuizData({ quizId: quizId.value, body, params });

  if (payload instanceof Error) {
    console.error(payload);
  } else if (payload?.statusCode === 429) {
    isRateLimited.value = true;
  } else {
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'leads_success');
    ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'quiz_success');
  }

  startClose();
};
</script>

<style lang="scss">
.quiz-popup {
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
    width: to-rem(701);
    inset: 0;
    margin: 10% auto;
    height: max-content;
    border-radius: var(--border-radius-x4);
  }

  &.wide {
    @media (min-width: 768px) {
      height: to-rem(500);
      max-height: 100vh;
      min-height: 0;
      overflow: hidden;
    }
  }

  &__title {
    margin-bottom: to-rem(24);
    margin-top: to-rem(34);
    padding-right: to-rem(48);

    @media (min-width: 768px) {
      padding-right: 0;
      margin-top: to-rem(8);
    }
  }
  &__search,
  &__phone {
    height: to-rem(48);
    max-height: to-rem(48);
    flex: 0;
  }

  &__search {
    margin-bottom: to-rem(24);
  }

  &__phone,
  &__checkbox {
    margin-bottom: to-rem(16);
  }

  &__checkbox {
    padding: 0;
    background-color: inherit;

    &:hover {
      background-color: inherit;
    }

    .a-checkbox__label-text {
      color: var(--base-gray-60);
    }
  }

  &__radios {
    max-height: to-rem(552);
    overflow-y: auto !important;
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
    padding-right: to-rem(16);
    margin-bottom: to-rem(40);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }

    @include block-scroll;

    .a-radio-group__item {
      flex-shrink: 0;

      @media (min-width: 768px) {
        padding-block: to-rem(17);
      }
    }
  }

  &__footer {
    display: flex;
    align-items: center;
    gap: to-rem(16);
    margin-top: auto;
  }

  &__step-title {
    font-size: to-rem(20);
    line-height: to-rem(28);
    margin-bottom: to-rem(13);

    @media (min-width: 768px) {
      font-size: to-rem(22);
      line-height: to-rem(30);
      margin-bottom: to-rem(11);
    }
  }

  &__steps {
    width: 100%;
  }

  &__button {
    gap: to-rem(12);

    &:not(.disabled):hover svg path {
      fill: var(--base-white);
    }

    &-send {
      margin-bottom: to-rem(32);
    }
  }

  &__thanks {
    &-title {
      margin-bottom: to-rem(10);
    }

    &-description {
      font-size: to-rem(14);
      line-height: to-rem(22);
      font-weight: 500;
    }
  }
}
</style>
