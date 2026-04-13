<template>
  <div class="main-journals__container">
    <section class="main-journals">
      <header class="main-journals__header">
        <ATitle tag="h2">Журнал абитуриента</ATitle>

        <div class="main-journals__buttons">
          <AButton
            class="main-journals__button main-journals__prev"
            size="small"
            variant="n-outline"
            @click="swiper.prev()"
          >
            <IconArrow />
          </AButton>
          <AButton
            class="main-journals__button main-journals__next"
            size="small"
            variant="n-outline"
            @click="swiper.next()"
          >
            <IconArrow class="main-journals__button-rotate" />
          </AButton>
        </div>
      </header>

      <client-only>
        <swiper-container
          v-if="journals?.length"
          ref="containerRef"
          v-bind="swiperSettings"
          class="main-journals__swiper-container"
        >
          <swiper-slide v-for="item in journals" :key="item.id" class="main-journals__slide">
            <JournalCard
              class="main-journals__item"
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

      <footer class="main-journals__link">
        <AButton to="/journal/" is-link variant="n-outline" @click.stop>Все новости</AButton>
      </footer>
    </section>
  </div>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiArticles } from '@/composables/api';
import IconArrow from '~/components/_icons/IconArrow.vue';

const containerRef = ref(null);
const swiperSettings = {
  slidesPerView: 'auto',
  spaceBetween: 16,
  freeMode: true
};

const swiper = useSwiper(containerRef);

const params = ref({
  perPage: 6,
  is_active: true,
  orderBy: '-published_at',
  with: ['image', 'categories', 'vote_counts', 'view_counts'].join()
});

const journalsQuery = useApiArticles(params);
await journalsQuery.suspense();
const journals = computed(() => journalsQuery?.data.value?.data || []);
</script>

<style lang="scss">
.main-journals {
  width: 100%;
  position: relative;
  overflow: hidden;

  &__container {
    margin-bottom: to-rem(48);
    position: relative;
    margin-inline: to-rem(-16);
    padding-inline: to-rem(16);
    overflow: hidden;

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
      margin-inline: to-rem(-30);
      padding-inline: to-rem(30);
    }

    @media (min-width: 1024px) {
      margin-inline: calc((var(--layout-width) - 100vw) / 2 + to-rem(7.5));
      padding-inline: calc((100vw - var(--layout-width)) / 2);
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

  &__item {
    width: 100%;
  }

  &__link {
    text-align: center;
    margin-top: to-rem(32);
  }
}
</style>
