<template>
  <Suspense>
    <LazyPageFaculty hydrate-on-visible>
      <FacultyTabAbout />
    </LazyPageFaculty>

    <template #fallback>
      <SkeletonAbout />
    </template>
  </Suspense>
</template>
