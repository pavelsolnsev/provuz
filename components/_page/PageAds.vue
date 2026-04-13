<template>
  <PPage>
    <ATitle class="ads__title" tag="h1">Информация о рекламодателе</ATitle>

    <div class="ads__container">
      <template v-if="!(promo instanceof Error)">
        <ATitle class="ads__title" tag="h2">{{ promo.name }}</ATitle>

        <section>
          <ATitle class="ads__sub-title" tag="h3">Данные организации</ATitle>
          <ul class="ads__list">
            <li>{{ promo.name }}</li>
            <li v-if="promo.inn">ИНН:{{ promo.inn }}</li>
            <li v-if="promo.city">{{ promo.city.name }}</li>
          </ul>
        </section>

        <section v-if="promo.address || promo.email || promo.phone">
          <ATitle class="ads__sub-title" tag="h3">Контакты</ATitle>
          <address>
            <ul class="ads__list">
              <li v-if="promo.address">
                <IconContactsLocation width="25" height="25" />
                {{ promo.address }}
              </li>
              <li v-if="promo.email">
                <NuxtLink :to="`mailto:${promo.email}`">
                  <IconContactsMail width="25" height="25" />
                  {{ promo.email }}
                </NuxtLink>
              </li>
              <li v-if="promo.phone">
                <NuxtLink :to="`tel:${getNumbers(promo.phone)}`">
                  <IconContactsPhone width="25" height="25" />
                  {{ promo.phone }}
                </NuxtLink>
              </li>
            </ul>
          </address>
        </section>
      </template>

      <p v-else class="ads__message">Рекламодатель с таким Id не найден</p>
    </div>
  </PPage>
</template>

<script setup>
import PPage from '~/components/_ui/p-page.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiAdvertisersId } from '@/composables/api/';
import IconContactsLocation from '~/components/_icons/IconContactsLocation.vue';
import IconContactsMail from '~/components/_icons/IconContactsMail.vue';
import IconContactsPhone from '~/components/_icons/IconContactsPhone.vue';

const { query } = useRoute();

if (!query.advertiser) {
  throw createError({
    statusCode: 404,
    statusMessage: '--- Id Not Found ---',
    fatal: true
  });
}

const params = ref({
  with: 'city'
});

const { data: promo } = await useApiAdvertisersId(query.advertiser, params).suspense();

const getNumbers = (value) => {
  return value?.replace(/\D/g, '');
};
</script>

<style lang="scss">
.ads {
  &__title {
    margin-block: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(40);
    }
  }

  &__container {
    margin-bottom: to-rem(48);

    @media (min-width: 768px) {
      margin-bottom: to-rem(60);
    }
  }

  &__message {
    font-weight: 500;
    font-size: to-rem(24);
    line-height: to-rem(32);

    @media (min-width: 768px) {
      font-size: to-rem(32);
      line-height: to-rem(40);
    }
  }

  &__sub-title {
    margin-bottom: to-rem(12);
  }

  &__list {
    display: flex;
    flex-direction: column;
    font-style: normal;
    margin-bottom: to-rem(40);
    gap: to-rem(8);

    li,
    a {
      display: flex;
      align-items: center;
      gap: to-rem(8);

      svg {
        padding: to-rem(5);
        background-color: var(--base-gray-20);
        border-radius: var(--border-radius-x2);
      }
    }
  }
}
</style>
