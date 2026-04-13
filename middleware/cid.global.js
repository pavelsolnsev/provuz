export default defineNuxtRouteMiddleware(() => {
  const storeInfo = useIndexStore();

  const cid = useCookie('cid');

  if (process.client) {
    if (!cid.value) {
      cid.value = useGenerateGUID();
      storeInfo.cid = cid.value;
    } else {
      storeInfo.cid = cid.value;
    }
  }
});
