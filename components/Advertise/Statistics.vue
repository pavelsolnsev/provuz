<template>
  <Section title="Статистика">
    <ul class="advertise-statistics">
      <li v-for="item in items" :key="item.id" class="advertise-statistics__item">
        <p class="advertise-statistics__count">{{ item.count }}</p>
        <p class="advertise-statistics__description">{{ item.description }}</p>
      </li>
    </ul>
  </Section>
</template>

<script setup>
import Section from './Section.vue';

const items = [
  { id: 1, count: '13 000 000+', description: 'Посещения сайта' },
  { id: 2, count: '11 000 000+', description: 'Уникальных пользователей' },
  { id: 3, count: '121 000+', description: 'Поданные заявки' },
  { id: 4, count: '10 000 000+', description: 'Уникальных пользователей' },
  { id: 5, count: '50 000 000+', description: 'Показы логотипа и айдентики' }
];
</script>

<style lang="scss" scoped>
.advertise-statistics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: to-rem(16);

  @media (min-width: 768px) {
    grid-template-columns: repeat(6, 1fr);
  }

  @media (min-width: 1024px) {
    display: flex;
  }

  &__item {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border: to-rem(1) solid var(--base-gray-20);
    border-radius: var(--border-radius-x2);
    background-color: var(--base-white);
    padding: to-rem(12);
    gap: to-rem(28);

    &:last-child {
      grid-column: span 2;
    }

    @media (min-width: 768px) {
      height: to-rem(124);
      grid-column: span 2;

      &:nth-child(4) {
        grid-column: span 3;
      }
      &:last-child {
        grid-column: span 3;
      }
    }

    @media (min-width: 1024px) {
      flex: 1;
      height: to-rem(140);
    }
  }

  &__count {
    color: var(--base-blue);
    font-size: to-rem(18);
    line-height: to-rem(24);
    font-weight: 700;

    @media (min-width: 768px) {
      font-size: to-rem(22);
      line-height: to-rem(28);
    }
  }

  &__description {
    color: var(--base-gray-80);
    font-size: to-rem(12);
    line-height: to-rem(18);
    font-weight: 600;

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }
}
</style>
