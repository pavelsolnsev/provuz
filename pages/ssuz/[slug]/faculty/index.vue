<template>
  <Suspense>
    <LazyPageOrganization hydrate-on-visible>
      <OrganizationTabFaculties />
    </LazyPageOrganization>

    <template #fallback>
      <SkeletonFaculty />
    </template>
  </Suspense>
</template>
