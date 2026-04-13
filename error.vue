<template>
  <NuxtLayout name="error">
    <PPage css-class="page-error">
      <Banner
        title="Кажется, такой страницы не существует!"
        description="Вы можете перейти на главную или оставить заявку на подбор учебного заведения"
      >
        <template #actions>
          <AButton
            to="/"
            is-link
            class="page-error__button"
            size="large"
            label="На главную"
            variant="tertiary"
            @click.stop
          />

          <AButton
            class="page-error__button"
            size="large"
            label="Оставить заявку"
            variant="quaternary"
            @click="storeIndex.isOpenLendModal = true"
          />
        </template>
      </Banner>
    </PPage>
  </NuxtLayout>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import AButton from '~/components/_ui/a-button.vue';

const storeIndex = useIndexStore();
</script>

<style lang="scss">
.page-error {
  margin-top: to-rem(56) !important;
  margin-bottom: to-rem(48);

  @media (min-width: 768px) {
    margin-top: to-rem(82) !important;
  }

  @media (min-width: 1024px) {
    margin-top: to-rem(24) !important;
    margin-bottom: to-rem(64);
  }

  &__button {
    width: 100%;

    @media (min-width: 768px) {
      width: to-rem(224);
    }
  }
}
</style>
