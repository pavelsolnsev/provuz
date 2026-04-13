<template>
  <Suspense>
    <LazyPageFaculty hydrate-on-visible>
      <FacultyTabPrograms type="college" is-faculty />
    </LazyPageFaculty>

    <template #fallback>
      <SkeletonPrograms />
    </template>
  </Suspense>
</template>
