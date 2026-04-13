<template>
  <Suspense>
    <LazyPageOrganization hydrate-on-visible>
      <OrganizationTabEge />
    </LazyPageOrganization>

    <template #fallback>
      <SkeletonPrograms />
    </template>
  </Suspense>
</template>
