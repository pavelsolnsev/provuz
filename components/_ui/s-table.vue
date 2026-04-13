<template>
  <table v-if="data?.length" class="table">
    <thead v-if="headers?.length">
      <tr>
        <th v-for="item in headers" :key="item.field">{{ item.text }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in data" :key="item.id">
        <template v-for="label in props.headers" :key="label.field">
          <td>
            <template v-if="$slots[label.field]">
              <slot :name="label.field" :item="item"></slot>
            </template>
            <template v-else>{{ item[label.field] }}</template>
          </td>
        </template>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
const props = defineProps({
  headers: {
    type: Array,
    default: () => {
      return [];
    }
  },
  data: {
    type: Array,
    required: true
  }
});
</script>

<style lang="scss" scoped>
.table {
  width: 100%;

  thead {
    height: to-rem(44);

    tr {
      height: to-rem(44);
      vertical-align: top;
      border-bottom: none;
    }
  }

  th {
    text-align: start;
    color: var(--base-blue);
    line-height: to-rem(24);

    &:not(:last-child) {
      padding-right: to-rem(8);
    }
  }

  tr {
    height: to-rem(64);
    border-bottom: to-rem(1) solid var(--base-gray-20);

    @media (max-width: 767px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  td {
    line-height: to-rem(24);

    &:not(:last-child) {
      padding-right: to-rem(8);
    }
  }
}
</style>
