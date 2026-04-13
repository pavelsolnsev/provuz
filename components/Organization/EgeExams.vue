<template v-if="exams?.length">
  {{ isHideEge ? 'Экзамен' : 'ЕГЭ' }}:

  <span class="font-s ege-exams__link">{{ requiredExamsText }}</span>
  <span v-if="notRequiredExamsText" class="font-s ege-exams__link"
    ><template v-if="requiredExamsText?.length">,</template>&nbsp;{{ notRequiredExamsText }}</span
  >
</template>

<script setup>
const props = defineProps({
  exams: {
    type: Array,
    default: () => []
  }
});
const route = useRoute();

const isHideEge = computed(() => route.path.startsWith('/vuz') && route.query.level);

const requiredExams = computed(() =>
  props.exams?.length ? props.exams.filter((i) => i.is_required).sort((a, b) => a.id - b.id) : []
);
const requiredExamsText = computed(() =>
  requiredExams.value?.length ? requiredExams.value.map((e) => e.short_name).join(', ') : ''
);

const notRequiredExams = computed(() =>
  props.exams?.length ? props.exams.filter((i) => !i.is_required).sort((a, b) => a.id - b.id) : []
);
const notRequiredExamsText = computed(() =>
  notRequiredExams.value?.length ? notRequiredExams.value.map((e) => e.short_name).join('/') : ''
);
</script>

<style lang="scss" scoped>
.ege-exams {
  &__link {
    color: var(--base-blue);
  }
}
</style>
