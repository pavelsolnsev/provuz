<template>
  <Suspense>
    <PageOrganization>
      <OrganizationTabAbout />
    </PageOrganization>

    <template #fallback>
      <SkeletonAbout />
    </template>
  </Suspense>
</template>