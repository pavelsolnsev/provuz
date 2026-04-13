<template>
  <Suspense>
    <LazyPageEge hydrate-on-visible />

    <template #fallback>
      <SkeletonEge />
    </template>
  </Suspense>
</template>

<script setup>
</script>
