<template>
  <section v-if="item" class="prof-card-block bg-block" :class="is.diploma && 'gray'">
    <!-- eslint-disable vue/no-v-html -->
    <ATitle tag="h2" class="prof-card-block__title"><span v-html="item.title" /></ATitle>

    <p v-if="(is.introduction || is.whoIs) && description" class="prof-card-block__description" v-html="description" />
    <p v-if="is.whoIs && secondary" class="prof-card-block__secondary" v-html="secondary" />

    <template v-if="is.salary">
      <ATabs v-if="tabs" v-model="currentTab" :items="tabs" class="prof-card-block__tabs" />
      <p v-if="annotation" class="prof-card-block__description" v-html="annotation" />

      <client-only>
        <swiper-container
          v-if="salaryItems?.length"
          ref="containerRef"
          :class="props.class"
          class="prof-card-block__levels"
          v-bind="swiperSettings"
        >
          <swiper-slide v-for="level in salaryItems" :key="level[0]" class="prof-card-block__level">
            <div class="prof-card-block__tag">{{ `${level[0][0].toUpperCase()}${level[0].slice(1)}` }}</div>
            <div class="prof-card-block__salary">
              {{ `от ${useCost(level[1].min, true)} до ${useCost(level[1].max, true)} тыс. ₽/мес` }}
            </div>

            <p v-if="level[1].description" class="prof-card-block__salary-description">{{ level[1].description }}</p>
          </swiper-slide>
        </swiper-container>
      </client-only>

      <p v-if="conclusion" class="prof-card-block__description last-desc" v-html="conclusion" />
    </template>

    <template v-if="isShowListItems">
      <p v-if="annotation" class="prof-card-block__description" v-html="annotation" />

      <ul v-if="listItems?.length" class="prof-card-block__list">
        <li v-for="(map, index) in listItems" :key="index" class="prof-card-block__item">
          <IconCheckBlock class="prof-card-block__icon" />
          <div v-for="(value, key) in map" :key="key">
            <span class="prof-card-block__bold">{{ key }}:</span> {{ value }}
          </div>
        </li>
      </ul>

      <p v-if="conclusion" class="prof-card-block__description last-desc" v-html="conclusion" />
    </template>

    <template v-if="is.plusMinus">
      <p v-if="annotation" class="prof-card-block__description" v-html="annotation" />

      <div class="prof-card-block__table-wrapper">
        <div class="prof-card-block__table">
          <div v-if="listItems.positive?.length" class="prof-card-block__column plus">
            <div class="prof-card-block__table-item">Плюсы</div>
            <div v-for="(positiveItem, index) in listItems.positive" :key="index" class="prof-card-block__table-item">
              <span v-for="(positiveValue, positiveKey) in positiveItem" :key="positiveKey">
                <span class="prof-card-block__bold">{{ positiveKey }}:</span> {{ positiveValue }}
              </span>
            </div>
          </div>
          <div v-if="listItems.negative?.length" class="prof-card-block__column minus">
            <div class="prof-card-block__table-item">Минусы</div>

            <div v-for="(negativeItem, index) in listItems.negative" :key="index" class="prof-card-block__table-item">
              <span v-for="(negativeValue, negativeKey) in negativeItem" :key="negativeKey">
                <span class="prof-card-block__bold">{{ negativeKey }}:</span> {{ negativeValue }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div v-if="is.diploma" class="prof-card-block__diploma">
      <p v-if="annotation" class="prof-card-block__description prof-card-block__bold" v-html="annotation" />

      <p v-if="conclusion" class="prof-card-block__description last-desc" v-html="conclusion" />
      <IconGerb class="prof-card-block__gerb" />
    </div>

    <template v-if="is.careerProspects">
      <p v-if="annotation" class="prof-card-block__description" v-html="annotation" />

      <ul class="prof-card-block__cards">
        <li v-for="(card, index) in listItems" :key="index" class="prof-card-block__card">
          <template v-for="(cardValue, cardKey) in card" :key="cardKey">
            <p class="prof-card-block__bold prof-card-block__card-title">{{ cardKey }}</p>
            <p class="prof-card-block__card-description">{{ cardValue }}</p>
          </template>
        </li>
      </ul>

      <p v-if="conclusion" class="prof-card-block__description last-desc" v-html="conclusion" />
    </template>
  </section>
</template>

<script setup>
import ATabs from '~/components/_ui/a-tabs.vue';
import ATitle from '~/components/_ui/a-title.vue';
import IconCheckBlock from '~/components/_icons/IconCheckBlock.vue';
import IconGerb from '~/components/_icons/IconGerb.vue';

const props = defineProps({
  item: {
    type: Object,
    default: null
  },
  data: {
    type: Object,
    default: null
  }
});

const swiperSettings = {
  slidesPerView: 'auto',
  spaceBetween: 8,
  freeMode: true
};

const is = computed(() => {
  const { block } = props.item;

  return {
    whoIs: block === 'Кто такой',
    salary: block === 'Зарплата',
    whatDoes: block === 'Чем занимается',
    specialization: block === 'Специализация',
    whatQualities: block === 'Какими качествами должен обладать',
    plusMinus: block === 'Плюсы и минусы профессии',
    careerProspects: block === 'Перспективы карьерного роста в профессии',
    whereWork: block === 'Где может работать',
    diploma: block === 'Диплом'
  };
});

const description = computed(() => {
  const { data } = props.item;

  if (is.value.introduction && typeof data === 'string') {
    return data;
  }

  if (is.value.whoIs && typeof data === 'object' && 'primary' in data) {
    return data.primary;
  }

  return null;
});

const secondary = computed(() => {
  const { data } = props.item;

  if (is.value.whoIs && typeof data === 'object' && 'secondary' in data) {
    return data?.secondary;
  }
  return null;
});

const tabs = computed(() =>
  is.value.salary && props.item.data ? Object.keys(props.item.data).map((el) => ({ name: el, slug: el })) : null
);
const currentTab = ref(tabs.value ? tabs.value[0].slug : null);
const annotation = computed(() => props.item?.annotation);
const conclusion = computed(() => props.item?.conclusion);
const salaryItems = computed(() => {
  const map = is.value.salary && props.item?.data[currentTab.value];

  if (!map) return;

  map['начальный уровень'].description = `${props.data.name} без опыта`;
  map['средний уровень'].description =
    // eslint-disable-next-line max-len
    'Могут зарабатывать опытные специалисты, а в крупных городах и на известных проектах эта сумма может быть значительно выше.';
  map[
    'эксперт'
    // eslint-disable-next-line max-len
  ].description = `Может получать топовый ${props.data.name}, работающий на высокобюджетных проектах, а иногда и значительно больше.`;

  return Object.entries(map).reverse();
});
const listItems = computed(() => props.item?.data);
const isShowListItems = computed(
  () => is.value.whatDoes || is.value.whatQualities || is.value.specialization || is.value.whereWork
);
</script>

<style lang="scss" scoped>
.prof-card-block {
  position: relative;
  padding: to-rem(16);
  scroll-margin-top: to-rem(56);

  @media (min-width: 768px) {
    scroll-margin-top: to-rem(66);
  }

  @media (min-width: 1024px) {
    scroll-margin-top: to-rem(76);
  }

  &.gray {
    background-color: var(--base-gray-20);
    border: to-rem(1) solid var(--color-border);
  }

  &__title {
    margin-bottom: to-rem(24);
  }

  &__description {
    margin-bottom: to-rem(24);

    &.last-desc {
      margin-bottom: 0;
    }
  }

  &__secondary {
    position: relative;
    padding: to-rem(10) to-rem(16);

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      background-color: var(--base-blue);
      width: to-rem(4);
    }

    &::after {
      content: '';
      inset: 0;
      position: absolute;
      background-color: var(--base-blue);
      opacity: 0.08;
    }
  }

  &:deep(.tabs) {
    margin-bottom: to-rem(24);
  }

  &__levels {
    display: flex;
    gap: to-rem(12);
    overflow-x: auto;
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      gap: to-rem(16);
    }
  }

  &__bold {
    font-weight: 600;
  }

  &__level {
    padding: to-rem(12);
    border: to-rem(1) solid var(--base-gray-20);
    border-radius: var(--border-radius-x4);
    min-height: to-rem(260);
    flex: 1;
    min-width: to-rem(240);
    background-color: var(--base-gray-10);

    @media (min-width: 768px) {
      min-width: to-rem(274);
    }

    @media (min-width: 1024px) {
      height: to-rem(210);
      width: 100%;
    }
  }

  &__tag {
    color: var(--base-gray-80);
    padding: to-rem(4) to-rem(13);
    font-size: to-rem(14);
    line-height: to-rem(22);
    background-color: var(--base-gray-20);
    border: to-rem(1) solid var(--color-border);
    width: max-content;
    border-radius: var(--border-radius-x8);
    margin-bottom: to-rem(24);
  }

  &__salary {
    font-weight: 600;
    font-size: to-rem(20);
    line-height: to-rem(28);

    &-description {
      margin-top: to-rem(16);
      color: var(--base-gray-80);
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
    margin-bottom: to-rem(24);
  }

  &__item {
    display: flex;
    gap: to-rem(10);

    @media (min-width: 768px) {
      gap: to-rem(16);
    }
  }

  &__icon {
    flex-shrink: 0;
  }

  &__table {
    width: 100%;
    overflow: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-radius: var(--border-radius-x4);
    border: to-rem(1) solid var(--base-gray-20);
    @include block-scroll;

    &::-webkit-scrollbar {
      height: to-rem(3);
    }

    &-item {
      min-width: to-rem(220);
      padding: to-rem(16) to-rem(20);

      &:first-child {
        background-color: var(--base-gray-10);
        font-size: to-rem(18);
        line-height: to-rem(26);
        font-weight: 600;
      }

      &.plus {
        border-top-left-radius: var(--border-radius-x4);
      }

      &:not(:last-child) {
        border-bottom: 1px solid var(--base-gray-20);
      }

      &:not(:first-child) {
        min-height: to-rem(180);
        border-bottom: 1px solid var(--base-gray-20);

        @media (min-width: 768px) {
          min-height: to-rem(100);
        }
      }
    }
  }

  &__column {
    &:first-child {
      border-right: to-rem(1) solid var(--base-gray-20);
    }

    &.plus .prof-card-block__table-item:first-child {
      border-top-left-radius: var(--border-radius-x4);
    }
    &.minus .prof-card-block__table-item:first-child {
      border-top-right-radius: var(--border-radius-x4);
    }
  }

  &__diploma {
    max-width: 70%;
  }

  &__gerb {
    position: absolute;
    right: to-rem(20);
    top: 0;
    --base-blue: #111111;
    opacity: 0.1;
    height: 100%;
    width: to-rem(220);
  }

  &__cards {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
  }

  &__card {
    padding: to-rem(16);
    background-color: var(--base-gray-10);
    border: to-rem(1) solid var(--base-gray-20);
    border-radius: var(--border-radius-x4);

    &-title {
      margin-bottom: to-rem(10);
    }

    &-description {
      font-size: to-rem(14);
      line-height: to-rem(22);
      color: var(--base-gray-80);
    }
  }
}
</style>
