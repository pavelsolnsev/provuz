<template>
  <Suspense>
    <LazyPageListing hydrate-on-visible type="college" />
    <template #fallback>
      <SkeletonListing />
    </template>
  </Suspense>
</template>
