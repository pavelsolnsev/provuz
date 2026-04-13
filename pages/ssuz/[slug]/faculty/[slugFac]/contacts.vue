<template>
  <Suspense>
    <LazyPageFaculty hydrate-on-visible>
      <FacultyTabContacts is-faculty />
    </LazyPageFaculty>

    <template #fallback>
      <SkeletonContacts />
    </template>
  </Suspense>
</template>
