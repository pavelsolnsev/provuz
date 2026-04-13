<template>
  <section class="org-licensed-spec">
    <ATitle class="org-licensed-spec__title" tag="h3">{{ data.title }}</ATitle>

    <div class="org-licensed-spec__table-wrapper">
      <STable :headers="data.headers" :data="data.values" />
    </div>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import STable from '~/components/_ui/s-table.vue';

const data = {
  title: 'Лицензированные специальности',
  headers: [
    { text: 'Код', field: 'code' },
    { text: 'Специальность', field: 'specialties' },
    { text: 'Уровень', field: 'level' }
  ],
  values: [
    {
      id: 1,
      code: '02.03.03',
      specialties: 'Математическое обеспечение и администрирование информационных систем',
      level: 'Бакалавриат'
    },
    { id: 2, code: '02.03.03', specialties: 'Психология', level: 'Бакалавриат' },
    { id: 3, code: '02.03.03', specialties: 'Юриспруденция', level: 'Бакалавриат' }
  ]
};
</script>

<style lang="scss">
.org-licensed-spec {
  &__title {
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(40);
    }
  }

  &__table-wrapper {
    @media (max-width: 500px) {
      overflow-x: auto;
    }
  }
}
</style>
