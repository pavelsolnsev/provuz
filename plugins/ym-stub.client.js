import { defineNuxtPlugin } from '#app';

/** Без ID Метрики вызовы ym() в коде не должны падать. */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  if (config.public.yandexMetrika?.id) {
    return;
  }
  if (typeof window !== 'undefined' && typeof window.ym !== 'function') {
    window.ym = () => {};
  }
});
