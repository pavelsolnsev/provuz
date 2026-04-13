<template>
  <div v-if="data?.length" class="org-reviews__container">
    <section class="org-reviews">
      <header class="org-reviews__header">
        <ATitle tag="h3" size="xl">{{ storeApi.organizationData.short_name }} в обзорах</ATitle>

        <div class="org-reviews__buttons">
          <AButton
            class="org-reviews__button org-reviews__prev"
            size="small"
            variant="n-outline"
            @click="swiper.prev()"
          >
            <IconArrow />
          </AButton>
          <AButton
            class="org-reviews__button org-reviews__next"
            size="small"
            variant="n-outline"
            @click="swiper.next()"
          >
            <IconArrow class="org-reviews__button-rotate" />
          </AButton>
        </div>
      </header>

      <client-only>
        <swiper-container ref="containerRef" v-bind="swiperSettings" class="org-reviews__swiper-container">
          <swiper-slide v-for="item in data" :key="item.id" class="org-reviews__slide">
            <JournalCard
              class="org-reviews__item"
              :title="item.name"
              :date="item.published_at"
              :description="item.description"
              :article-slug="item.slug"
              :chips="item.categories"
              :image="item?.image?.url"
              :views="item.view_counts.all"
              :likes="item.vote_counts.likes"
              :dislikes="item.vote_counts.dislikes"
              section="summary"
            />
          </swiper-slide>
        </swiper-container>
      </client-only>
    </section>
  </div>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useApiArticles } from '@/composables/api';
import { useApiStore } from '~/store/api';
import IconArrow from '~/components/_icons/IconArrow.vue';

const storeApi = useApiStore();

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
  section: 'summary',
  organization_id: storeApi.organizationData?.id,
  with: ['image', 'categories', 'vote_counts', 'view_counts'].join()
});

const articlesQuery = useApiArticles(params);
await articlesQuery.suspense();
const data = computed(() => articlesQuery?.data.value || []);
</script>

<style lang="scss">
.org-reviews {
  width: 100%;
  position: relative;
  overflow: hidden;

  &__container {
    margin-bottom: to-rem(40);
    position: relative;
    margin-inline: to-rem(-16);
    padding-inline: to-rem(16);
    overflow: hidden;

    @media (min-width: 768px) {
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
}
</style>
