<template>
  <section class="prof-card-related bg-block">
    <ATitle tag="h2" class="prof-card-related__title">Связанные профессии</ATitle>

    <div v-if="relatedItems?.length" v-show="false">
      <NuxtLink
        v-for="(article, index) in relatedItems"
        :key="index"
        :to="{ name: 'prof-profSlug', params: { profSlug: article.slug } }"
        >{{ article.name }}</NuxtLink
      >
    </div>

    <client-only>
      <swiper-container
        v-if="relatedItems?.length"
        ref="containerRef"
        class="prof-card-related__items"
        v-bind="swiperSettings"
      >
        <swiper-slide
          v-for="item in relatedItems"
          :key="item.id"
          class="prof-card-related__item"
          @click="goToProfession(item.slug)"
        >
          <div class="prof-card-related__tag">
            {{ parentsId.includes(item.id) ? 'Родительская профессия' : 'Смежная профессия' }}
          </div>

          <div class="prof-card-related__name">{{ item.name }}</div>
        </swiper-slide>
      </swiper-container>
    </client-only>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';

const props = defineProps({
  parents: {
    type: Array,
    default: () => []
  },
  children: {
    type: Array,
    default: () => []
  }
});
const router = useRouter();

const swiperSettings = {
  slidesPerView: 'auto',
  spaceBetween: 8,
  freeMode: true
};

const parentsId = computed(() => props.parents?.map((parent) => parent.id) || []);
const relatedItems = computed(() => [...props.parents, ...props.children]);

const goToProfession = (profSlug) => {
  router.push({ name: 'prof-profSlug', params: { profSlug } });
};
</script>

<style lang="scss" scoped>
.prof-card-related {
  scroll-margin-top: to-rem(56);

  @media (min-width: 768px) {
    scroll-margin-top: to-rem(66);
  }

  @media (min-width: 1024px) {
    scroll-margin-top: to-rem(76);
  }

  &__title {
    margin-bottom: to-rem(24);
  }

  &__item {
    height: auto;
    flex-basis: 100%;
    padding: to-rem(12);
    background-color: var(--base-gray-10);
    border-radius: var(--border-radius-x4);
    border: to-rem(1) solid var(--base-gray-20);
    max-width: to-rem(256);
    cursor: pointer;

    @media (min-width: 768px) {
      max-width: to-rem(348);
    }
  }

  &__tag {
    color: var(--base-blue-secondary);
    font-size: to-rem(14);
    line-height: to-rem(22);
    margin-bottom: to-rem(16);
  }

  &__name {
    font-weight: 600;
    font-size: to-rem(20);
    line-height: tor-em(28);
  }
}
</style>
