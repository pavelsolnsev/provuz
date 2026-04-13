<template>
  <Section title="Кому подходит реклама (демо)">
    <ul class="advertise-suitable">
      <li v-for="item in items" :key="item.id" class="advertise-suitable__item">
        <div class="advertise-suitable__title">{{ item.title }}</div>

        <NuxtImg :src="item.imgSrc" alt="Icon" loading="lazy" class="advertise-suitable__img" />
      </li>
    </ul>
  </Section>
</template>

<script setup>
import Section from './Section.vue';

const items = [
  { id: 1, title: 'Онлайн-школам', imgSrc: '/images/advertise/c-book.webp' },
  { id: 2, title: 'Колледжам, вузам, образовательным центрам', imgSrc: '/images/advertise/c-org.webp' },
  { id: 3, title: 'Сервисам для обучения', imgSrc: '/images/advertise/c-settings.webp' },
  { id: 4, title: 'IT-компаниям, курсам, платформам', imgSrc: '/images/advertise/c-code.webp' },
  { id: 5, title: 'Работодателям и HR-проектам', imgSrc: '/images/advertise/c-card.webp' },
  { id: 6, title: 'Брендам, ориентированным на молодёжь', imgSrc: '/images/advertise/c-social.webp' }
];
</script>

<style lang="scss" scoped>
.advertise-suitable {
  display: flex;
  flex-direction: column;
  gap: to-rem(16);

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }

  &__item {
    position: relative;
    overflow: hidden;
    background-color: var(--base-white);
    border-radius: to-rem(8);
    padding: to-rem(16);
    height: to-rem(110);

    @media (min-width: 768px) {
      height: to-rem(156);
    }

    &:nth-child(4) .advertise-suitable__img {
      transform: rotate(-15deg);
    }
  }

  &__title {
    font-weight: 700;
    font-size: to-rem(16);
    line-height: to-rem(22);
    z-index: 2;
    position: relative;
    width: 70%;

    @media (min-width: 768px) {
      width: 100%;
    }
  }

  &__img {
    position: absolute;
    right: 0;
    bottom: 0;
    width: max-content;
    width: to-rem(125);
    flex-shrink: 0;
    z-index: 1;
    bottom: to-rem(-10);

    @media (min-width: 768px) {
      width: to-rem(159);
      bottom: to-rem(-20);
    }
  }
}
</style>
