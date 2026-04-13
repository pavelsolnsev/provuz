<template>
  <section>
    {{ total }}
    {{
      storeIndex.path === 'vuz'
        ? `вуз` + useGetNoun(total, '', 'а', 'ов')
        : `колледж` + useGetNoun(total, '', 'а', 'ей')
    }}
    / {{ programs }} программ{{ useGetNoun(programs, 'а', 'ы', '') }}
  </section>
</template>

<script setup>
import { useIndexStore } from '~/store/index';

const storeIndex = useIndexStore();

defineProps({
  total: {
    type: [String, Number],
    default: 0
  },
  programs: {
    type: [String, Number],
    default: 0
  }
});
</script>
