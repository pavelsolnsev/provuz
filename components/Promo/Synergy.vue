<template>
  <div class="promo-partner-demo">
    <div class="promo-partner-demo__container">
      <img
        class="promo-partner-demo__logo"
        width="99"
        height="19"
        src="/images/promo/partner-demo-logo.webp"
        alt="Логотип"
      />

      <!-- eslint-disable vue/no-v-html -->
      <div v-html="html" />

      <NuxtLink class="promo-partner-demo__link" :to="{ name: 'ads', query: { advertiser: ident } }">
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
.promo-partner-demo {
  flex-basis: 100%;
  background-image: url('@/public/images/promo/partner-demo-mobile.webp');
  background-repeat: no-repeat;
  background-size: contain;
  background-position: bottom right;
  background-color: var(--base-red);
  height: auto;

  @media (min-width: 768px) {
    border-radius: var(--border-radius-x4);
    background-image: url('@/public/images/promo/partner-demo-tablet.webp');
  }

  @media (min-width: 1024px) {
    background-position: to-rem(-19);
    background-size: cover;
    background-image: url('@/public/images/promo/partner-demo.webp');
    // height: auto;
  }

  @media (min-width: 1280px) {
    background-position: bottom right;
  }

  &__logo {
    width: to-rem(88);
    height: to-rem(10);
    margin-bottom: to-rem(15);

    @media (min-width: 768px) {
      margin-bottom: to-rem(29);
      width: to-rem(150);
      height: to-rem(17);
    }

    @media (min-width: 1024px) {
      width: to-rem(174);
      height: to-rem(20);
      margin-bottom: to-rem(24);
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
    font-size: to-rem(7);
    line-height: to-rem(18);
    font-weight: 500;
    top: to-rem(10);
    right: to-rem(13);
    width: to-rem(72);
    height: to-rem(15);
    backdrop-filter: blur(to-rem(11));
    background-color: #ffffff3d;
    border-radius: to-rem(62);
    text-wrap: nowrap;

    @media (min-width: 768px) {
      right: to-rem(20);
      width: to-rem(140);
      height: to-rem(29);
      padding-right: to-rem(14);
      padding-left: to-rem(20);
      gap: to-rem(6);
      font-size: to-rem(14);
      line-height: to-rem(36);
      backdrop-filter: blur(to-rem(21.67));
    }

    @media (min-width: 1024px) {
      width: to-rem(142);
      height: to-rem(29);
      padding-right: to-rem(15);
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
    color: var(--base-white);
    font-weight: 700;
    font-size: to-rem(12);
    letter-spacing: -3%;
    margin-bottom: to-rem(2);

    @media (min-width: 768px) {
      max-width: 78%;
      font-weight: 800;
      margin-bottom: to-rem(3);
      font-size: to-rem(23);
    }

    @media (min-width: 1024px) {
      max-width: 100%;
      margin-bottom: to-rem(4);
      font-size: to-rem(27);
    }

    &-inverse {
      background-color: var(--base-white);
      color: var(--base-black);
    }
  }

  &__description {
    color: var(--base-white);
    font-size: to-rem(8);
    letter-spacing: -3%;
    max-width: to-rem(144);
    margin-bottom: to-rem(8);

    @media (min-width: 768px) {
      margin-bottom: to-rem(14);
      font-size: to-rem(17);
      max-width: 78%;
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(9);
      font-size: to-rem(18);
    }
  }

  &__button {
    padding: to-rem(3) to-rem(22);
    border-radius: to-rem(101);
    background-color: var(--base-white);
    color: var(--base-black);
    font-size: to-rem(8);
    font-weight: 700;
    width: max-content;

    @media (min-width: 768px) {
      border-radius: to-rem(189);
      font-size: to-rem(15);
      padding: to-rem(7) to-rem(42);
    }

    @media (min-width: 1024px) {
      border-radius: to-rem(213);
      font-size: to-rem(17);
      padding: to-rem(8) to-rem(47);
    }
  }
}
</style>
