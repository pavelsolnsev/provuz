<template>
  <div class="rating">
    <svg
      v-for="item in stars"
      :key="item"
      width="16"
      height="15"
      viewBox="0 0 16 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs v-if="isFloat && parseInt(quantity) + 1 === item">
        <linearGradient id="grad">
          <stop :offset="`${floatNum}%`" stop-color="var(--base-orange)" />
          <stop :offset="`${stopNum}%`" stop-color="var(--base-gray-20)" />
        </linearGradient>
      </defs>
      <path
        :class="{ 'filled': item <= Number(quantity), 'float-fill': isFloat && parseInt(quantity) + 1 === item }"
        d="M8 0L11.1693 3.63778L15.6085 5.52786L13.1281 9.66622L12.7023 14.4721L8 13.392L3.29772 14.4721L2.8719 9.66622L0.391548 5.52786L4.83066 3.63778L8 0Z"
        fill="url(#grad)"
      />
    </svg>

    <span class="font-xs rating__number">{{ quantity }}</span>
  </div>
</template>

<script setup>
const props = defineProps({
  quantity: {
    type: [String, Number],
    default: 0
  }
});

const isFloat = Number(props.quantity) % 1 !== 0;
const floatNum = isFloat ? Math.round((Number(props.quantity) % 1) * 10) * 10 : 0;
const stopNum = floatNum ? (10 - floatNum) * 10 : 0;
const stars = useCreateRange(5).map((el) => el + 1);
</script>

<style lang="scss">
.rating {
  display: flex;
  align-items: center;

  svg {
    height: to-rem(16);

    path {
      fill: var(--base-gray-20);

      &.filled {
        fill: var(--base-orange);
      }

      &.float-fill {
        fill: url(#grad);
      }
    }
  }

  &__number {
    margin-left: to-rem(4);
  }
}
</style>
