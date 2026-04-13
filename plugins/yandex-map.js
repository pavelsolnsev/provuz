import { defineNuxtPlugin } from '#app';
import YmapPlugin from 'vue-yandex-maps';

const settings = {
  lang: 'ru_RU',
  coordorder: 'latlong',
  debug: false,
  version: '2.1'
};
export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig(nuxtApp);
  const apiKey = config.public.yMapApiKey;
  if (!apiKey) {
    return;
  }
  nuxtApp.vueApp.use(YmapPlugin, { ...settings, apiKey });
});
