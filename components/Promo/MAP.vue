<template>
  <div class="promo-map">
    <div class="promo-map__container">
      <img class="promo-map__logo" width="99" height="19" src="/images/promo/map_logo.webp" alt="Логотип" />

      <!-- eslint-disable vue/no-v-html -->
      <div v-html="html" />

      <NuxtLink class="promo-map__link" :to="{ name: 'ads', query: { advertiser: ident } }">
        Реклама 0+
        <IconPromoLink />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import IconPromoLink from '~/components/_icons/IconPromoLink.vue';

defineProps({
  html: {
    type: String,
    default: null
  },
  ident: {
    type: [String, Number],
    default: null
  }
});
</script>

<style lang="scss">
.promo-map {
  flex-basis: 100%;
  background-image: url('@/public/images/promo/map_mobile.webp');
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top right;
  background-color: var(--base-gray-20);

  @media (min-width: 768px) {
    border-radius: var(--border-radius-x4);
    background-size: contain;
    background-image: url('@/public/images/promo/map_tablet.webp');
  }

  @media (min-width: 1024px) {
    background-size: cover;
    background-image: url('@/public/images/promo/map.webp');
  }

  &__logo {
    width: to-rem(99);
    height: to-rem(19);
    margin-bottom: to-rem(15);

    @media (min-width: 768px) {
      margin-bottom: to-rem(17);
      width: to-rem(153);
      height: to-rem(30);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(10);
    }
  }

  &__container {
    padding: to-rem(10);
    height: max-content;

    @media (min-width: 768px) {
      padding: to-rem(10) to-rem(20);
    }
  }

  &__link {
    display: flex;
    align-items: center;
    gap: to-rem(4);
    position: absolute;
    padding-right: to-rem(8);
    padding-left: to-rem(13);
    font-size: to-rem(9);
    line-height: to-rem(24);
    font-weight: 500;
    top: to-rem(10);
    right: to-rem(10);
    width: to-rem(93);
    height: to-rem(19);
    backdrop-filter: blur(to-rem(14.21));
    background-color: #ffffff61;
    border-radius: to-rem(80);

    @media (min-width: 768px) {
      right: to-rem(20);
      width: to-rem(140);
      height: to-rem(26);
      padding-right: to-rem(23);
      padding-left: to-rem(20);
      gap: to-rem(5);
      font-size: to-rem(13);
      line-height: to-rem(32);
      backdrop-filter: blur(to-rem(19.23));
    }

    @media (min-width: 1024px) {
      width: to-rem(142);
      height: to-rem(29);
      padding-right: to-rem(17);
      font-size: to-rem(14);
      line-height: to-rem(36);
      backdrop-filter: blur(to-rem(21.66));
    }

    svg {
      width: to-rem(9);
      height: to-rem(9);

      @media (min-width: 768px) {
        width: to-rem(20);
        height: to-rem(20);
      }
    }
  }

  &__header {
    font-weight: 800;
    font-size: to-rem(20);
    line-height: 90%;
    letter-spacing: -2%;
    margin-bottom: to-rem(4);

    @media (min-width: 768px) {
      margin-bottom: to-rem(6);
      font-size: to-rem(31);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(8);
      font-size: to-rem(39);
    }
  }

  &__list {
    display: flex;
    flex-wrap: wrap;
    gap: to-rem(7);
    margin-bottom: to-rem(17);

    @media (min-width: 768px) {
      margin-bottom: to-rem(19);
      gap: to-rem(12);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(10);
      gap: to-rem(15);
    }
  }

  &__item {
    display: flex;
    align-items: center;
    gap: to-rem(5);
    font-weight: 500;
    font-size: to-rem(11);
    line-height: to-rem(10);
    letter-spacing: -3%;

    @media (min-width: 768px) {
      font-size: to-rem(18);
      line-height: to-rem(16);
      gap: to-rem(8);
    }

    @media (min-width: 1024px) {
      font-size: to-rem(22);
      line-height: to-rem(20);
      gap: to-rem(10);
    }

    svg {
      width: to-rem(11);
      height: to-rem(11);

      @media (min-width: 768px) {
        width: to-rem(17);
        height: to-rem(17);
      }

      @media (min-width: 1024px) {
        width: to-rem(22);
        height: to-rem(22);
      }
    }
  }

  &__button {
    padding: to-rem(3) to-rem(7);
    background-color: var(--base-yellow);
    font-size: to-rem(10);
    font-weight: 500;
    width: max-content;

    @media (min-width: 768px) {
      font-size: to-rem(10);
      padding: to-rem(6);
    }

    @media (min-width: 1024px) {
      font-size: to-rem(13);
      padding: to-rem(6);
    }
  }
}
</style>
