<template>
  <Suspense>
    <LazyPageOrganization hydrate-on-visible>
      <OrganizationTabContacts />
    </LazyPageOrganization>

    <template #fallback>
      <SkeletonContacts />
    </template>
  </Suspense>
</template>
