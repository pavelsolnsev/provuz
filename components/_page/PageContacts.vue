<template>
  <PPage>
    <ATitle tag="h1" class="contacts__title">Контакты</ATitle>

    <p class="contacts__description">
      По любым вопросам размещения организации, рекламы или при обнаружении ошибок, пожалуйста, пишите нам на почту
      <NuxtLink class="contacts__link" to="mailto:ads@university.example">ads@university.example</NuxtLink>
    </p>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ATitle from '~/components/_ui/a-title.vue';

useSeoMeta({
  title: 'Контакты (демо)',
  description: 'Демонстрационная страница контактов для портфолио.',
});
</script>

<style lang="scss">
.contacts {
  &__title {
    margin: to-rem(24) 0;
  }

  &__description {
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(40);

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
      margin-bottom: to-rem(60);
    }
  }

  &__link {
    color: var(--base-blue);
    text-decoration: underline;
  }
}
</style>
