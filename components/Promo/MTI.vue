<template>
  <div class="promo-mti">
    <div class="promo-mti__container">
      <img class="promo-mti__logo" width="99" height="19" src="/images/promo/mti_logo.webp" alt="Логотип" />
      <!-- eslint-disable vue/no-v-html -->
      <div v-html="html" />

      <NuxtLink class="promo-mti__link" :to="{ name: 'ads', query: { advertiser: ident } }">
        Реклама 0+
        <IconPromoLink fill="white" />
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
.promo-mti {
  flex-basis: 100%;
  background-image: url('@/public/images/promo/mti_mobile.webp');
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top right;
  background-color: var(--base-yellow);
  height: max-content;

  @media (min-width: 768px) {
    height: auto;
    border-radius: var(--border-radius-x4);
    background-size: contain;
    background-image: url('@/public/images/promo/mti_tablet.webp');
  }

  @media (min-width: 1024px) {
    background-size: cover;
    background-image: url('@/public/images/promo/mti.webp');
  }

  &__logo {
    width: to-rem(129);
    height: to-rem(12);
    margin-bottom: to-rem(19);

    @media (min-width: 768px) {
      margin-bottom: to-rem(27);
      width: to-rem(176);
      height: to-rem(16);
    }

    @media (min-width: 1024px) {
      width: to-rem(261);
      height: to-rem(25);
      margin-bottom: to-rem(19);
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
    gap: to-rem(2);
    color: var(--base-white);
    position: absolute;
    padding-right: to-rem(7);
    padding-left: to-rem(9);
    font-size: to-rem(6);
    line-height: to-rem(17);
    font-weight: 500;
    top: to-rem(10);
    right: to-rem(13);
    width: to-rem(66);
    height: to-rem(19);
    backdrop-filter: blur(to-rem(10.1));
    background-color: #b4b4b461;
    border-radius: to-rem(80);
    text-wrap: nowrap;

    @media (min-width: 768px) {
      right: to-rem(20);
      width: to-rem(140);
      height: to-rem(29);
      padding-right: to-rem(23);
      padding-left: to-rem(20);
      gap: to-rem(6);
      font-size: to-rem(14);
      line-height: to-rem(36);
      backdrop-filter: blur(to-rem(21.67));
    }

    @media (min-width: 1024px) {
      width: to-rem(142);
      height: to-rem(29);
      padding-right: to-rem(17);
      font-size: to-rem(14);
      line-height: to-rem(36);
    }

    svg {
      width: to-rem(9);
      height: to-rem(9);

      @media (min-width: 768px) {
        width: to-rem(18);
        height: to-rem(18);
      }
    }
  }

  &__header {
    display: flex;
    align-items: center;
    gap: to-rem(2);

    @media (min-width: 768px) {
      gap: to-rem(4);
    }

    @media (min-width: 1024px) {
      gap: to-rem(5);
    }
  }

  &__title {
    display: inline-block;
    font-weight: 700;
    font-size: to-rem(18);
    line-height: 90%;
    letter-spacing: -2%;
    margin-bottom: to-rem(3);

    @media (min-width: 768px) {
      margin-bottom: to-rem(6);
      font-size: to-rem(31);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(7);
      font-size: to-rem(37);
    }
  }

  &__chips {
    color: var(--base-white);
    font-size: to-rem(10);
    letter-spacing: -2%;
    line-height: 90%;
    font-weight: 700;
    padding: to-rem(2) to-rem(6);
    background-color: var(--base-black);
    border-radius: to-rem(28);
    vertical-align: middle;

    @media (min-width: 768px) {
      border-radius: to-rem(48);
      padding: to-rem(4) to-rem(10);
      font-size: to-rem(17);
    }

    @media (min-width: 1024px) {
      border-radius: to-rem(52);
      padding: to-rem(5) to-rem(11);
      font-size: to-rem(19);
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(7);
    margin-bottom: to-rem(12);

    @media (min-width: 768px) {
      flex-direction: row;
      margin-bottom: to-rem(19);
      gap: to-rem(13);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(10);
      gap: to-rem(14);
    }
  }

  &__item {
    display: flex;
    align-items: center;
    gap: to-rem(5);
    font-weight: 500;
    font-size: to-rem(8);
    line-height: to-rem(8);
    letter-spacing: -3%;

    @media (min-width: 768px) {
      font-size: to-rem(18);
      line-height: to-rem(16);
      gap: to-rem(8);
    }

    @media (min-width: 1024px) {
      font-size: to-rem(17);
      line-height: to-rem(16);
      gap: to-rem(10);
    }

    svg {
      width: to-rem(8);
      height: to-rem(8);

      @media (min-width: 768px) {
        width: to-rem(14);
        height: to-rem(14);
      }

      @media (min-width: 1024px) {
        width: to-rem(17);
        height: to-rem(17);
      }
    }
  }

  &__button {
    padding: to-rem(4) to-rem(36);
    background-color: var(--base-white);
    border-radius: to-rem(125);
    font-size: to-rem(10);
    font-weight: 700;
    width: max-content;

    @media (min-width: 768px) {
      border-radius: to-rem(181);
      font-size: to-rem(10);
      padding: to-rem(6) to-rem(54);
    }

    @media (min-width: 1024px) {
      border-radius: to-rem(200);
      font-size: to-rem(13);
      padding: to-rem(7) to-rem(59);
    }
  }
}
</style>
