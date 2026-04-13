<template>
  <Suspense>
    <LazyPageOrganization hydrate-on-visible>
      <OrganizationTabPrograms type="college" />
    </LazyPageOrganization>

    <template #fallback>
      <SkeletonPrograms />
    </template>
  </Suspense>
</template>
