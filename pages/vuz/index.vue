<template>
  <Suspense>
    <LazyPageListing hydrate-on-visible type="university" />
    <template #fallback>
      <SkeletonListing />
    </template>
  </Suspense>
</template>
