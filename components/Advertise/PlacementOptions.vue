<template>
  <Section title="Варианты размещения (демо)" has-actions @next="swiper.next()" @prev="swiper.prev()">
    <client-only>
      <swiper-container ref="containerRef" v-bind="swiperSettings">
        <swiper-slide v-for="item in cards" :key="item.id" class="placement-options__item">
          <div class="placement-options__header">
            <div class="placement-options__img-wrapper">
              <NuxtImg loading="lazy" class="placement-options__img" :src="item.imgSrc" alt="Иконка" />
            </div>
            <ATitle tag="h3" class="placement-options__title">{{ item.title }}</ATitle>
          </div>

          <p class="placement-options__description">{{ item.firstDescription }}</p>
          <br />
          <p class="placement-options__description">{{ item.secondDescription }}</p>
        </swiper-slide>
      </swiper-container>
    </client-only>
  </Section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import Section from './Section.vue';

const containerRef = ref(null);
const swiper = useSwiper(containerRef);
const swiperSettings = {
  slidesPerView: 'auto',
  spaceBetween: 16,
  freeMode: true
};

const cards = [
  {
    id: 1,
    title: 'E-mail рассылки',
    firstDescription: 'Персональный контакт с активной аудиторией: абитуриенты, студенты и родители.',
    secondDescription: `Высокий уровень прочтения и кликабельности - отличный вариант для объявлений,
       мероприятий, акций и образовательных программ.`,
    imgSrc: '/images/advertise/mail.webp'
  },
  {
    id: 2,
    title: 'Баннер-растяжка',
    firstDescription: 'Максимальная видимость на странице — формат, который видят все пользователи.',
    secondDescription: `Подходит для задач: повышение узнаваемости бренда,
     быстрый набор трафика, анонс мероприятий и приёма документов.`,
    imgSrc: '/images/advertise/banner.webp'
  },
  {
    id: 3,
    title: 'Тексто-графический модуль',
    firstDescription: 'Компактный рекламный блок с изображением и текстовым описанием.',
    secondDescription: `Хороший выбор для точечной коммуникации — позволяет продвигать
     конкретные курсы, программы обучения, сервисы, события.`,
    imgSrc: '/images/advertise/grafic.webp'
  },
  {
    id: 4,
    title: 'Статья',
    firstDescription: 'Глубокое знакомство аудитории с вашим продуктом или программой.',
    secondDescription: `Высокий уровень прочтения — отличный вариант для
     публикации экспертных материалов, обзоров, кейсов и образовательных статей.`,
    imgSrc: '/images/advertise/article.webp'
  },
  {
    id: 5,
    title: 'День открытых дверей',
    firstDescription: 'Специальный формат для образовательных организаций.',
    secondDescription: `Ваш ДОД увидят школьники и родители в каталоге,
     который активно смотрят в период поступления. Высокая конверсия в посещения и записи.`,
    imgSrc: '/images/advertise/dod.webp'
  },
  {
    id: 6,
    title: 'Баннер с CTA',
    firstDescription: 'Визуальный инструмент, который привлекает внимание  и мотивирует к целевому действию.',
    secondDescription: `В данном примере CTA: «Подать документы»,
     что напрямую стимулирует переход на оформление заявки или консультацию по поступлению.`,
    imgSrc: '/images/advertise/sta.webp'
  }
];
</script>

<style lang="scss" scoped>
.placement-options {
  &__item {
    background-color: var(--base-white);
    border: to-rem(1) solid var(--base-gray-20);
    border-radius: var(--border-radius-x2);
    padding: to-rem(16);
    display: flex;
    flex-direction: column;
    width: to-rem(288);
    height: auto;
  }

  &__header {
    display: flex;
    gap: to-rem(16);
    align-items: center;
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      flex-direction: column;
      align-items: flex-start;
      gap: to-rem(32);
    }
  }

  &__img {
    flex-shrink: 0;

    @media (min-width: 1024px) {
      width: to-rem(47);
      height: to-rem(47);
    }

    &-wrapper {
      background-color: var(--base-blue);
      padding: to-rem(5);
      border-radius: to-rem(30);

      @media (min-width: 1024px) {
        padding: to-rem(8.5);
        border-radius: to-rem(47);
      }
    }
  }

  &__title {
    font-size: to-rem(18);
    line-height: to-rem(24);
  }

  &__description {
    font-size: to-rem(12);
    line-height: to-rem(20);
    color: #11253d;
  }
}
</style>
