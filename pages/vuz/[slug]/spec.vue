<template>
  <Suspense>
    <LazyPageOrganization hydrate-on-visible>
      <OrganizationTabSpecialties />
    </LazyPageOrganization>

    <template #fallback>
      <SkeletonSpec />
    </template>
  </Suspense>
</template>
