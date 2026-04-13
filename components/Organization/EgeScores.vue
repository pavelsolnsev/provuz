<template>
  <section v-if="Object.keys(monitorings)?.length" class="ege-scores">
    <ATitle tag="h3" class="ege-scores__title" size="xl"
      >Средний балл {{ storeIndex.path === 'vuz' ? 'ЕГЭ' : 'аттестата' }}
      {{ storeApi.organizationData?.short_name }}</ATitle
    >

    <table class="ege-scores__table" :style="{ marginBottom: isShowAll ? 0 : null }">
      <thead>
        <tr>
          <th v-for="item in headers" :key="item.label">
            {{ item.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.label">
          <td>{{ row.name }}</td>
          <template v-for="(headerItem, headerIdx) in headers" :key="headerItem.label">
            <template v-for="item in monitorings[headerItem.label]" :key="item.id">
              <td v-if="item.label === row.label">
                <span v-if="headerIdx === 1 && storeAuth.isAuth">{{ item.value || '-' }}</span>
                <button
                  v-else-if="headerIdx === 1 && !storeAuth.isAuth"
                  class="ege-scores__show-btn"
                  @click="handleAuth"
                >
                  Посмотреть
                </button>
                <span v-else-if="item.value">{{ item.value === '0' ? '-' : item.value }}</span>
                <span v-else class="ege-scores__question">{{ '?' }}</span>
              </td>
            </template>
          </template>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { useApiStore } from '~/store/api';
import { useApiMonitorings } from '@/composables/api/';

const storeApi = useApiStore();
const storeIndex = useIndexStore();
const storeAuth = useAuthStore();
const year = useCurrentYear();
const COLUMN_COUNT = 5;
const range = useCreateRange(COLUMN_COUNT);

const rows = reactive([
  {
    name: `Средний балл ${storeIndex.path === 'vuz' ? 'ЕГЭ' : 'аттестата'}`,
    label: storeIndex.path === 'vuz' ? 'ege' : 'att'
  },
  {
    name: `Средний балл ${storeIndex.path === 'vuz' ? 'ЕГЭ' : 'аттестата'} (бюджет)`,
    label: storeIndex.path === 'vuz' ? 'free' : 'attF'
  },
  {
    name: `Средний балл ${storeIndex.path === 'vuz' ? 'ЕГЭ' : 'аттестата'} (платно)`,
    label: storeIndex.path === 'vuz' ? 'pay' : 'attP'
  }
]);
const isShowAll = ref(false);
// const studentsKeys = ['o', 'oz', 'z'];
const rowsKeys = storeIndex.path === 'vuz' ? ['ege', 'free', 'pay'] : ['att', 'attF', 'attP'];

const yearParams = range.map((el) => year - (el + 1)).join();

const convertParams = yearParams.split(',').reduce((acc, cur) => {
  acc[cur] = null;
  return acc;
}, {});

const monitoringParams = computed(() => ({
  organization_id: storeApi.organizationData?.id,
  orderBy: '-year',
  perPage: 'all',
  year: yearParams
}));

await useApiMonitorings(monitoringParams).suspense();

const monitorings = computed(() => {
  const data = storeApi.monitoringsData.reduce((acc, cur, _, arr) => {
    if (!acc[cur.year]) {
      let filteredList = arr.filter((el) => el.year === cur.year && rowsKeys.includes(el.label));
      // TODO: ПОКА НЕ НУЖНО, НО МОЖЕТ ПРИГОДИТЬСЯ
      // if (filteredList.some((el) => studentsKeys.includes(el.label))) {
      //   const studentsItem = filteredList.reduce(
      //     (studAcc, studCur) => {
      //       if (studentsKeys.includes(studCur.label)) {
      //         studAcc.value += parseInt(studCur.value);
      //       }

      //       return studAcc;
      //     },
      //     { label: 'students', value: 0 }
      //   );

      //   if (studentsItem.value) filteredList.push(studentsItem);
      // }

      for (const key of rowsKeys) {
        if (!filteredList.some((el) => el.label === key)) {
          filteredList.push({ label: key, value: null });
        }
      }

      filteredList = useRemoveDuplicatesByKey(filteredList, 'label');

      acc[cur.year] = filteredList.slice(0, 3);
    }

    return acc;
  }, convertParams);

  for (const key in data) {
    if (!data[key]) {
      data[key] = rowsKeys.map((k) => ({ label: k, value: null }));
    }
  }

  return data;
});

const years = Object.keys(monitorings.value).reverse().slice(0, COLUMN_COUNT);
const headers = [{ label: 'Год' }, ...years.map((el) => ({ label: el }))];

const handleAuth = () => {
  storeAuth.hideRedirectToProfile = true;
  storeAuth.isOpenModal = true;
  storeAuth.modalSource = {
    form_type: 'card',
    organization_name: storeApi.organizationData.name,
    answers: ''
  };
};
</script>

<style lang="scss">
.ege-scores {
  margin-bottom: to-rem(40);

  &__title {
    margin-bottom: to-rem(24);
  }

  &__table {
    width: 100%;
    background-color: var(--base-white);
    border-radius: var(--border-radius-x2);
    overflow-x: scroll;
    display: block;
    empty-cells: hide;

    @media (min-width: 768px) {
      display: table;
      overflow-x: initial;
    }

    th,
    td {
      padding: to-rem(20);
      text-align: start;
    }

    th {
      color: var(--base-blue);
      font-weight: 600;
    }

    td {
      font-size: to-rem(14);
      line-height: to-rem(22);

      @media (min-width: 768px) {
        font-size: to-rem(16);
        line-height: to-rem(24);
      }
    }

    thead tr,
    tr:not(:last-child) {
      border-bottom: to-rem(1) solid var(--base-gray-20);
    }
  }

  &__show-btn {
    border: none;
    background-color: transparent;
    color: var(--base-blue);
    cursor: pointer;
  }

  &__button {
    &-wrapper {
      display: flex;
      justify-content: center;
      width: 100%;
    }
  }

  &__question {
    padding: to-rem(5) to-rem(10);
    color: var(--base-white);
    font-weight: 500;
    background-color: var(--base-gray-60);
    border-radius: var(--border-radius-x10);
  }
}
</style>
