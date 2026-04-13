<template>
  <section v-if="storeApi.organizationEventsData?.length" class="org-events">
    <header class="org-events__header">
      <ATitle tag="h3" size="xl">
        {{ !isFaculty ? 'Дни открытых дверей' : 'Ближайшие события' }}
        <template v-if="!isFaculty">
          {{ injectData?.short_name }}
        </template>
      </ATitle>

      <div class="org-events__buttons">
        <AButton class="org-events__button org-events__prev" size="small" variant="tertiary" @click="swiper.prev()">
          <IconArrow
        /></AButton>
        <AButton class="org-events__button org-events__next" size="small" variant="tertiary" @click="swiper.next()">
          <IconArrow class="org-events__button-rotate"
        /></AButton>
      </div>
    </header>

    <client-only>
      <swiper-container ref="containerRef" class="org-events__list" v-bind="swiperSettings">
        <swiper-slide v-for="item in storeApi.organizationEventsData" :key="item">
          <OrganizationEventCard
            :key="item"
            :title="item.name"
            :date="item?.start_date_formatted"
            :description="item.about"
            :address="item.address"
            :faculty-name="item.faculty?.name"
            :path="item.url_params ? item.url + item.url_params : item.url"
            :is-online="item.is_online"
          />
        </swiper-slide>
      </swiper-container>
    </client-only>

    <footer class="org-events__actions">
      <AButton :to="openDoorsPath" is-link variant="n-outline" @click.stop>Смотреть все</AButton>
    </footer>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useApiStore } from '~/store/api';
import { useApiOrganizationEvents } from '@/composables/api';
import IconArrow from '~/components/_icons/IconArrow.vue';

const props = defineProps({
  isFaculty: {
    type: Boolean,
    default: false
  }
});

const storeApi = useApiStore();
const indexStore = useIndexStore();

const injectData = !props.isFaculty ? storeApi.organizationData : storeApi.facultyData;
const containerRef = ref(null);

const swiper = useSwiper(containerRef);
const openDoorsPath = `/${indexStore.path}/city/${injectData.city.slug}/opendoors/`;

const swiperSettings = {
  slidesPerView: 'auto',
  spaceBetween: 16,
  scrollbar: true,
  freeMode: true,
  scrollbar: {
    draggable: true
  },
  injectStyles: [
    `.swiper {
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

const eventsParams = computed(() => ({
  organization_id: !props.isFaculty ? injectData?.id : undefined,
  faculty_id: props.isFaculty ? injectData?.id : undefined,
  is_published: true,
  is_active: true,
  orderBy: 'start_date',
  with: 'faculty'
}));

await useApiOrganizationEvents(eventsParams).suspense();
</script>

<style lang="scss">
.org-events {
  position: relative;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    margin-bottom: to-rem(24);

    @media (min-width: 1024px) {
      margin-bottom: to-rem(32);
    }
  }

  &__list {
    display: flex;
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
  }

  swiper-slide {
    display: flex;
    height: auto;
    width: to-rem(280);

    @media (min-width: 768px) {
      width: to-rem(380);
    }
  }

  &__buttons {
    display: flex;
    gap: to-rem(8);
  }

  &__button {
    height: to-rem(36);
    width: to-rem(36);

    @media (min-width: 1024px) {
      height: to-rem(45);
      width: to-rem(45);
    }

    &:hover svg path {
      stroke: var(--base-white);
    }

    &-rotate {
      transform: rotate(180deg);
    }
  }

  &__actions {
    margin-top: to-rem(32);
    text-align: center;
  }
}
</style>
