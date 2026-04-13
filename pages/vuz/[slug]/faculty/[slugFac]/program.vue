<template>
  <Suspense>
    <LazyPageFaculty hydrate-on-visible>
      <FacultyTabPrograms is-faculty />
    </LazyPageFaculty>

    <template #fallback>
      <SkeletonPrograms />
    </template>
  </Suspense>
</template>
