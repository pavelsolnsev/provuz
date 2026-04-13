<template>
  <Suspense>
    <LazyPageFaculty hydrate-on-visible>
      <FacultyTabEge />
    </LazyPageFaculty>

    <template #fallback>
      <SkeletonPrograms />
    </template>
  </Suspense>
</template>
