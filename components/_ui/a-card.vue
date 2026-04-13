<template>
  <div class="a-card">
    <div class="a-card__container">
      <slot />
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.a-card {
  border-radius: var(--border-radius-x2);
  padding: to-rem(16);
  background-color: var(--base-white);
  box-shadow: 0 0 24px 0 rgba(207, 207, 207, 0.25);

  @media (min-width: 768px) {
    border: to-rem(1) solid var(--base-gray-20);
  }
}
</style>
