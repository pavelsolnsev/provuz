<template>
  <PPage>
    <ATitle tag="h1" class="about__title">О сайте</ATitle>

    <p class="about__description">
      Это демонстрационный каталог образовательных организаций для портфолио; тексты и данные не относятся к реальному заказчику.
    </p>
    <p class="about__description">
      На портале действует гибкая система поиска учебных заведений по множеству параметров.
    </p>
    <p class="about__description">Аудитория нашего портала: школьники, абитуриенты и их родители.</p>
    <p class="about__description">
      Колледжи и вузы имеют возможность бесплатно размещать информацию о своих учебных заведениях.
    </p>
    <p class="about__description">
      Мы регулярно собираем и обновляем информацию самостоятельно, используя официальные сайты образовательных
      организаций или по запросам на электронную почту.
    </p>
    <p class="about__description">
      Подробнее на странице
      <NuxtLink to="/info/update/" class="about__link">«Вузам и колледжам»</NuxtLink>
    </p>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ATitle from '~/components/_ui/a-title.vue';

useSeoMeta({
  title: 'О сайте (демо)',
  description: 'Демонстрационная страница для портфолио.',
});
</script>

<style lang="scss">
.about {
  &__title {
    margin: to-rem(24) 0;
  }

  &__description {
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(12);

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
  }

  &__link {
    color: var(--base-blue);
    text-decoration: underline;
  }
}
</style>