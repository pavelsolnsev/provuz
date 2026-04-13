<template>
  <section class="journal-lead">
    <ATitle class="journal-lead__title" tag="h2">Получите консультацию эксперта по выбору специальности</ATitle>

    <p class="journal-lead__description">Заполните форму и специалсит свяжется с вами в ближайшее время</p>

    <div class="journal-lead__input-block"></div>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
</script>

<style lang="scss">
.journal-lead {
  padding: to-rem(20);
  background-color: var(--base-gray-20);
  border-radius: var(--border-radius-x4);

  &__title,
  &__description {
    margin-bottom: to-rem(24);
  }

  &__description {
    color: var(--base-gray-80);
    font-size: to-rem(16);
    line-height: to-rem(24);

    @media (min-width: 768px) {
      font-size: to-rem(18);
      line-height: to-rem(26);
    }
  }
}
</style>
