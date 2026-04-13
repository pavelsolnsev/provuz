<template>
  <Section title="Аудитория платформы">
    <ul class="adv-lecture-hall">
      <li v-for="item in progressList" :key="item.id" class="adv-lecture-hall__item">
        <div class="adv-lecture-hall__header">
          <div class="adv-lecture-hall__title">{{ item.title }}</div>
          <div class="adv-lecture-hall__count">{{ item.progress }}%</div>
        </div>

        <AProgress :current-step="item.progress" :pages="100" />
      </li>
    </ul>
  </Section>
</template>

<script setup>
import AProgress from '../_ui/a-progress.vue';
import Section from './Section.vue';

const progressList = [
  { id: 1, title: 'Абитуриенты магистратуры, аспирантуры', progress: 26 },
  { id: 2, title: 'Родители', progress: 37 },
  { id: 3, title: 'Абитуриенты колледжа, бакалавриат, специалитет', progress: 13 },
  { id: 4, title: 'Учащиеся 9-11 классов', progress: 9 },
  { id: 5, title: 'Остальные', progress: 9 }
];
</script>

<style lang="scss" scoped>
.adv-lecture-hall {
  padding: to-rem(20);
  background-color: var(--base-white);
  border: to-rem(1) solid var(--base-gray-20);
  border-radius: var(--border-radius-x2);
  display: flex;
  flex-direction: column;
  gap: to-rem(32);

  &__item {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: to-rem(16);
  }

  &__header {
    display: flex;
    width: 100%;
    justify-content: space-between;
  }

  &__title {
    font-weight: 700;
    font-size: to-rem(16);
    line-height: to-rem(22);

    @media (min-width: 768px) {
      font-size: to-rem(18);
      line-height: to-rem(24);
    }
  }

  &__count {
    color: var(--base-blue);
    font-size: to-rem(16);
    line-height: to-rem(24);
    font-weight: 600;
  }
}
</style>
