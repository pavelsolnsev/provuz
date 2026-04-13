<template>
  <Suspense>
    <PageFaculty>
      <FacultyTabAbout />
    </PageFaculty>

    <template #fallback>
      <SkeletonAbout />
    </template>
  </Suspense>
</template>