<template>
  <section class="listing-promo">
    <div class="listing-promo__container">
      <video
        preload="auto"
        width="1440"
        autoplay
        playsinline
        webkit-playsinline
        muted
        loop
        x-webkit-airplay="allow"
        class="listing-promo__video"
      >
        <source src="/video/promo.webm" type="video/webm" />
        Ваш браузер не поддерживает встроенные видео
      </video>

      <p class="font-ml listing-promo__title">Баннер под рекламу</p>
    </div>
  </section>
</template>

<script setup></script>

<style lang="scss">
.listing-promo {
  position: relative;
  height: to-rem(124);
  border-radius: 0;
  overflow: hidden;

  @media (min-width: 768px) {
    height: to-rem(168);
    border-radius: var(--border-radius-x4);
  }

  &__container {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding-inline: 0;
    height: inherit;

    @media (min-width: 768px) {
      padding-inline: to-rem(0);
    }
  }

  &__video {
    overflow: hidden;
    width: inherit;
    height: inherit;
    object-fit: cover;
    transform: scale(1.3);

    @media (min-width: 768px) {
      transform: none;
      border-radius: var(--border-radius-x4);
    }
  }

  &__title {
    color: var(--base-white);
    font-weight: 600;
    position: absolute;
    font-size: to-rem(20);
    line-height: to-rem(28);

    @media (min-width: 768px) {
      font-size: to-rem(22);
      line-height: to-rem(30);
    }
  }
}
</style>
