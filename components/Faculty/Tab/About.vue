<template>
  <section class="faculty-tab-about">
    <ATitle tag="h2" class="faculty-tab-about__title" size="2xl"
      >{{ storeApi.facultyData.short_name }} {{ storeApi.organizationData.short_name }}</ATitle
    >

    <div class="faculty-tab-about__sections">
      <FacultyPrograms />
      <OrganizationEvents is-faculty />
      <OrganizationGallery is-faculty />
      <OrganizationInformation is-faculty />
      <OrganizationContactInfo is-faculty />
    </div>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { useApiStore } from '~/store/api';

const storeApi = useApiStore();
</script>

<style lang="scss" scoped>
.faculty-tab-about {
  margin-bottom: to-rem(64);

  &__title {
    padding-bottom: to-rem(32);
    margin-bottom: to-rem(32);
    border-bottom: to-rem(1) solid var(--base-gray-20);
  }

  &__sections {
    display: flex;
    flex-direction: column;
    gap: to-rem(48);

    &:last-child {
      margin-bottom: to-rem(48);
    }
  }
}
</style>
