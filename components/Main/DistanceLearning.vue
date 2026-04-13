<template>
  <section v-if="payload" class="distance-learning">
    <ATitle tag="h2" class="distance-learning__title">Дистанционное обучение</ATitle>

    <ATabs
      v-model="currentTab"
      :items="tabsItems"
      variant="equal-width"
      max-width="400px"
      class="distance-learning__tabs"
    />

    <client-only>
      <swiper-container
        v-if="payload?.data?.length"
        ref="containerRef"
        v-bind="swiperSettings"
        class="distance-learning__list"
      >
        <swiper-slide v-for="item in payload.data" :key="item.id">
          <MainDistanceLearningCard
            :logo="item.logotype_card?.url"
            :link="`/${path}/${item.slug}/program/?form=dist`"
            :short-name="item.short_name"
          />
        </swiper-slide>
      </swiper-container>
    </client-only>

    <footer class="distance-learning__link">
      <AButton :to="`/${path}?form=dist`" is-link variant="n-outline" @click.stop>Все программы</AButton>
    </footer>
  </section>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import ATabs from '~/components/_ui/a-tabs.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiOrganizations } from '@/composables/api/';

const currentTab = ref('college');
const containerRef = ref(null);
const tabsItems = [
  { name: 'Колледжи', slug: 'college' },
  { name: 'Вузы', slug: 'university' }
];

const swiperSettings = {
  slidesPerView: 2,
  spaceBetween: 16,
  centeredSlides: false,
  grid: {
    rows: 3,
    fill: 'row'
  },
  breakpoints: {
    768: {
      slidesPerView: 3,
      grid: {
        rows: 2,
        fill: 'row'
      }
    },
    1024: {
      slidesPerView: 'auto',
      centeredSlides: false,
      grid: {
        rows: 1
      }
    }
  }
};

const path = computed(() => (currentTab.value === 'college' ? 'ssuz' : 'vuz'));

const organizationsParams = ref({
  type: currentTab.value,
  with: 'logotype_card,organization_specialities_count',
  form_slug: 'dist',
  sub_type: 'main',
  perPage: 10,
  orderBy: 'programs-count'
});

const organizationsQuery = useApiOrganizations(organizationsParams);
await organizationsQuery.suspense();
const payload = computed(() => organizationsQuery.data.value || { data: [], meta: {} });

watch(currentTab, async () => {
  organizationsParams.value.type = currentTab.value;
  await organizationsQuery.refetch();
});
</script>

<style lang="scss" scoped>
.distance-learning {
  display: flex;
  flex-direction: column;
  gap: to-rem(24);

  @media (min-width: 768px) {
    gap: to-rem(32);
  }

  &__list {
    height: auto;

    @media (max-width: 1023px) {
      :deep(.swiper-wrapper) {
        justify-content: center;
      }
    }
  }

  swiper-slide {
    width: max-content;
    height: auto;
    display: flex;
    justify-content: center;
  }

  &__link {
    text-align: center;
  }
}
</style>
