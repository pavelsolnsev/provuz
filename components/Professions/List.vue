<template>
  <ul v-if="professions?.length" class="prof-list">
    <li v-for="item in professions" :key="item.id" class="prof-list__item">
      <ProfessionsCard :data="item" />
    </li>
  </ul>
</template>

<script setup>
const storeApi = useApiStore();
const professions = computed(() => storeApi.professions?.data || []);
</script>

<style lang="scss" scoped>
.prof-list {
  display: flex;
  flex-direction: column;
  gap: to-rem(16);

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  @media (min-width: 1028px) {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
  }
}
</style>
