<template>
  <PPage>
    <template #breadcrumbs>
      <ABreadcrumb :items="breadcrumbs" />
    </template>

    <div class="page-adv-sections">
      <Banner
        title="Реклама (демо)"
        description="Демонстрационный текст для портфолио: образовательный каталог с типичной структурой разделов и лид-форм без привязки к реальному бренду."
      />
      <Statistics />
      <LectureHall />
      <PlacementOptions />
      <Lead />
      <Info />
      <Suitable />
      <Contacts />
    </div>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ABreadcrumb from '~/components/_ui/a-breadcrumb.vue';
import Banner from '~/components/Advertise/Banner.vue';
import Statistics from '~/components/Advertise/Statistics.vue';
import LectureHall from '~/components/Advertise/LectureHall.vue';
import PlacementOptions from '~/components/Advertise/PlacementOptions.vue';
import Lead from '~/components/Advertise/Lead.vue';
import Info from '~/components/Advertise/Info.vue';
import Suitable from '~/components/Advertise/Suitable.vue';
import Contacts from '~/components/Advertise/Contacts.vue';

const breadcrumbs = [{ title: 'Реклама (демо)' }];

useSeoMeta({
  title: 'Реклама (демо)',
  description: 'Демонстрационная страница для портфолио.',
});
</script>

<style lang="scss" scoped>
.page-adv-sections {
  display: flex;
  flex-direction: column;
  gap: to-rem(40);
}
</style>
