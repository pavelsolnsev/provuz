<template>
  <div v-if="data.length" class="article-recommended__container">
    <section class="article-recommended">
      <header class="article-recommended__header">
        <ATitle tag="h2">Читать также</ATitle>

        <div class="article-recommended__buttons">
          <AButton
            class="article-recommended__button article-recommended__prev"
            size="small"
            variant="n-outline"
            @click="swiper.prev()"
          >
            <IconArrow
          /></AButton>
          <AButton
            class="article-recommended__button article-recommended__next"
            size="small"
            variant="n-outline"
            @click="swiper.next()"
          >
            <IconArrow class="article-recommended__button-rotate"
          /></AButton>
        </div>
      </header>
      <client-only>
        <swiper-container ref="containerRef" v-bind="swiperSettings" class="article-recommended__swiper-container">
          <swiper-slide v-for="item in data" :key="item?.id" class="article-recommended__slide">
            <JournalCard
              class="article-recommended__item"
              :title="item.name"
              :date="item.published_at"
              :description="item.description"
              :article-slug="item.slug"
              :chips="item.categories"
              :image="item?.image?.url"
              :views="item.view_counts.all"
              :likes="item.vote_counts.likes"
              :dislikes="item.vote_counts.dislikes"
            />
          </swiper-slide>
        </swiper-container>
      </client-only>
    </section>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ATitle from '~/components/_ui/a-title.vue';
import IconArrow from '~/components/_icons/IconArrow.vue';

defineProps({
  data: {
    type: Array,
    default: () => []
  }
});
const containerRef = ref(null);
const swiperSettings = {
  slidesPerView: 'auto',
  spaceBetween: 16,
  freeMode: true,
  injectStyles: [
    `
    .swiper {
      overflow: visible;
    }
  `
  ]
};

const swiper = useSwiper(containerRef);
</script>

<style lang="scss">
.article-recommended {
  width: 100%;
  position: relative;
  overflow: hidden;

  &__container {
    margin-bottom: to-rem(48);
    position: relative;
    margin-inline: to-rem(-16);
    padding-inline: to-rem(16);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
      margin-inline: to-rem(-30);
      padding-inline: to-rem(30);
    }

    @media (min-width: 1024px) {
      margin-inline: calc((var(--layout-width) - 100dvw) / 2 + to-rem(7.5));
      padding-inline: calc((100dvw - var(--layout-width)) / 2);
    }
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: to-rem(32);
  }

  &__buttons {
    display: flex;
    gap: to-rem(8);
  }

  &__swiper-container {
    display: flex;
    overflow: visible;
  }

  swiper-slide {
    display: flex;
    height: auto;
    width: to-rem(288);

    @media (min-width: 768px) {
      width: to-rem(450);
    }

    @media (min-width: 1024px) {
      width: to-rem(357);
    }
  }

  &__button {
    height: to-rem(36);
    width: to-rem(36);
    background: var(--base-white) !important;
    border: none !important;

    @media (min-width: 1024px) {
      height: to-rem(45);
      width: to-rem(45);
    }

    &:hover {
      opacity: 0.7;
    }

    &-rotate {
      transform: rotate(180deg);
    }
  }
}
</style>
