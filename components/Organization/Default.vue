<template>
  <OrganizationEgeScores class="org-default__section" />
  <OrganizationInformation class="org-default__section" />
  <OrganizationContactInfo class="org-default__section" is-hide-link />
  <OrganizationTabSpecialties class="org-default__section" is-in-section />
</template>

<script setup></script>

<style lang="scss">
.org-default {
  &__section {
    margin-block: to-rem(40);

    @media (min-width: 768px) {
      margin-block: to-rem(48);
    }
  }
}
</style>
