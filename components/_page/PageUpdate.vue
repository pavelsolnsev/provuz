<template>
  <PPage>
    <ATitle tag="h1" class="update__title">Вузам и колледжам</ATitle>

    <p class="update__description">
      Мы регулярно обновляем информацию о вузах и колледжах Российской Федерации, используя официальные сайты учебных
      заведений.
    </p>

    <p class="update__description">
      Вы можете размещать и обновлять информацию о своем учебном заведении совершенно бесплатно.
    </p>

    <p class="update__description">
      За оплату Вы - можете __ выделять вашу организацию в каталоге и/или размещать рекламный баннер, однако само по
      себе размещение информации об организации, днях открытых дверей и прочей информации является бесплатным.
    </p>

    <p class="update__description mb-zero">Если вашей организации</p>

    <ul class="update__list">
      <li>нет в каталоге</li>
      <li>размещена не точная, устаревшая информация</li>
      <li>нет дня открытых дверей</li>
      <li>или есть другие вопросы</li>
    </ul>

    <p class="update__description">
      Пожалуйста, напишите нам на почту
      <NuxtLink class="update__link" to="mailto:ads@university.example">ads@university.example</NuxtLink>
    </p>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ATitle from '~/components/_ui/a-title.vue';

useSeoMeta({
  title: 'Вузам и колледжам (демо)',
  description: 'Демонстрационный текст для портфолио; реальные договорённости с заказчиком не подразумеваются.',
});
</script>

<style lang="scss">
.update {
  &__title {
    margin: to-rem(24) 0;
  }

  &__description {
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      font-size: to-rem(16);
      line-height: to-rem(24);
    }

    &:last-child {
      margin-bottom: to-rem(40);

      @media (min-width: 768px) {
        margin-bottom: to-rem(60);
      }
    }

    &.mb-zero {
      margin-bottom: to-rem(0);
    }
  }

  &__link {
    color: var(--base-blue);
    text-decoration: underline;
  }

  &__list {
    margin-bottom: to-rem(24);
    list-style-type: square;
    display: flex;
    flex-direction: column;
    gap: to-rem(8);

    li {
      margin-left: to-rem(19);
    }
  }
}
</style>
