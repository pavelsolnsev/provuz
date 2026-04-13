<template>
  <section v-if="data?.length" class="org-gallery">
    <header class="org-gallery__header">
      <ATitle tag="h2" class="org-gallery__title">{{ data.title }}: {{ injectData.short_name }}</ATitle>

      <div class="org-gallery__buttons">
        <AButton class="org-gallery__button org-gallery__prev" size="small" variant="tertiary" @click="swiper.prev()">
          <IconArrow
        /></AButton>
        <AButton class="org-gallery__button org-gallery__next" size="small" variant="tertiary" @click="swiper.next()">
          <IconArrow class="org-gallery__button-rotate"
        /></AButton>
      </div>
    </header>
    <client-only>
      <swiper-container ref="containerRef" v-bind="swiperSettings">
        <swiper-slide v-for="item in data" :key="item.id" class="org-gallery__slide">
          <NuxtImg loading="lazy" class="org-gallery__img" :src="item.url" alt="Картинка организации" />
        </swiper-slide>
      </swiper-container>
    </client-only>
  </section>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiStore } from '~/store/api';
import { useApiFiles } from '@/composables/api/';
import IconArrow from '~/components/_icons/IconArrow.vue';

const props = defineProps({
  isFaculty: {
    type: Boolean,
    default: false
  }
});

const storeApi = useApiStore();
const storeIndex = useIndexStore();

const injectData = !props.isFaculty ? storeApi.organizationData : inject('facultyData');
const containerRef = ref(null);
const swiperSettings = {
  slidesPerView: 'auto',
  spaceBetween: 20,
  scrollbar: true,
  freeMode: true,
  scrollbar: {
    draggable: true
  },
  injectStyles: [
    `
    .swiper {
      overflow: visible;
    }

    .swiper-scrollbar.swiper-scrollbar-horizontal {
      position: relative;
      margin-top: 2.5rem;
      height: 0.375rem;
      border-radius: 1.25rem;
      width: 100%;
      left: 0;
      cursor: pointer;
    }

    .swiper-scrollbar-drag {
       background-color: var(--base-blue);
       cursor: grab;
    }
  `
  ]
};

const swiper = useSwiper(containerRef);

const params = {
  organization_id: !props.isFaculty ? (storeIndex.path === 'vuz' ? injectData?.id : injectData?.parent_id) : undefined,
  faculty_id: props.isFaculty ? injectData?.id : undefined,
  collection: 'illustrations'
};
const filesParams = ref(params);
const filesQuery = useApiFiles(filesParams);
await filesQuery.suspense();
const data = computed(() => filesQuery.data.value || { data: [], meta: {} });
</script>

<style lang="scss">
.org-gallery {
  overflow: hidden;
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

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: to-rem(24);

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
    }
  }

  &__buttons {
    display: flex;
    gap: to-rem(8);
  }

  swiper-slide {
    width: to-rem(276);
    height: to-rem(195);

    @media (min-width: 1024px) {
      width: to-rem(380);
      height: to-rem(269);
    }
  }

  &__button {
    height: to-rem(36);
    width: to-rem(36);

    @media (min-width: 1024px) {
      height: to-rem(45);
      width: to-rem(45);
    }

    &.a-button {
      background-color: var(--base-white);
    }

    &-rotate {
      transform: rotate(180deg);
    }
  }

  &__img {
    border-radius: var(--border-radius-x4);
    cursor: grab;
    height: 100%;
    object-fit: cover;
  }
}
</style>
