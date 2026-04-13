<template>
  <Suspense>
    <LazyPageSpecialtiesEge hydrate-on-visible />

    <template #fallback>
      <SkeletonEge />
    </template>
  </Suspense>
</template>
