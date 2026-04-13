<template>
  <Suspense>
    <LazyPageOrganization hydrate-on-visible>
      <OrganizationTabAbout />
    </LazyPageOrganization>

    <template #fallback>
      <SkeletonAbout />
    </template>
  </Suspense>
</template>
