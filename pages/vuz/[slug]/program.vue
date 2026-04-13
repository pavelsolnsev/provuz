<template>
  <Suspense>
    <LazyPageOrganization hydrate-on-visible>
      <OrganizationTabPrograms type="university" />
    </LazyPageOrganization>

    <template #fallback>
      <SkeletonPrograms />
    </template>
  </Suspense>
</template>
