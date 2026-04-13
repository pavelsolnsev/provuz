<template>
  <section class="advertise-info">
    <div class="advertise-info__main">
      <ATitle tag="h2" class="advertise-info__title">Почему площадка интересна рекламодателям (демо)</ATitle>

      <ul class="advertise-info__items">
        <li v-for="item in items" :key="item.id" class="advertise-info__item">
          <IconLi class="advertise-info__icon" />

          <div class="advertise-info__text">
            <div class="advertise-info__sub-title">{{ item.title }}</div>
            <div class="advertise-info__description">{{ item.description }}</div>
          </div>
        </li>
      </ul>
    </div>

    <NuxtImg src="/images/advertise/girls.webp" alt="Icon" height="249" loading="lazy" class="advertise-info__img" />
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import IconLi from '../_icons/IconLi.vue';

const items = [
  {
    id: 1,
    title: 'Точная и горячая аудитория',
    description: 'Абитуриенты и родители, которые сейчас выбирают направление.'
  },
  {
    id: 2,
    title: 'Надёжность и прозрачная аналитика',
    description: 'Предоставляем отчёты: показы, клики, CTR, переходы.'
  },
  {
    id: 3,
    title: 'Разные уровни охвата — локально и по всей РФ',
    description: 'Можно продвигать как один вуз/город, так и федеральную кампанию.'
  },
  {
    id: 4,
    title: 'Командная работа с партнёром',
    description: 'Помогаем выбрать формат, собрать креативы и адаптировать материалы.'
  }
];
</script>

<style lang="scss" scoped>
.advertise-info {
  display: flex;
  flex-direction: column;
  gap: to-rem(32);

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  &__title {
    margin-bottom: to-rem(32);
  }

  &__img {
    width: 100%;
    height: to-rem(249);
    border-radius: var(--border-radius-x2);
    object-fit: cover;

    @media (min-width: 768px) {
      height: to-rem(284);
    }
  }

  &__icon {
    height: to-rem(22);
  }

  &__items {
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
  }

  &__item {
    display: grid;
    gap: to-rem(8);
    grid-template-columns: to-rem(12) 1fr;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: to-rem(8);
  }

  &__sub-title {
    font-weight: 700;
    font-size: to-rem(16);
    line-height: to-rem(22);
  }

  &__description {
    font-size: to-rem(12);
    line-height: to-rem(20);
  }
}
</style>
