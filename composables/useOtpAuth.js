export const useOtpAuth = (options = {}) => {
  const {
    requireFullCode = false,
    onSuccess,
    onError,
    postAuthWithOpts,
    setToken,
    getCid,
    getPhone,
    getDevice,
    getUrl
  } = options;

  const code = ref(null);
  const isInvalid = ref(false);

  watch(code, async (v) => {
    // Clear invalid state on any change
    isInvalid.value = false;

    if (v && (!requireFullCode || String(v).length === 6)) {
      const device = getDevice();
      const indexStore = getCid();
      const body = {
        phone: getPhone(),
        password: v,
        cid: indexStore.cid,
        url: getUrl(),
        city: indexStore.city?.name || 'Россия',
        device: device.value
      };

      try {
        // Добавляем заголовок для пропуска редиректа на 401 (неправильный OTP код)
        const payload = await postAuthWithOpts({
          body,
          headers: { 'X-Skip-Auth-Redirect': 'true' }
        });
        if (!payload) {
          isInvalid.value = true;
          return;
        }
        const { access_token, expires_in } = payload;
        setToken(access_token, expires_in);

        // Вызываем onSuccess отдельно, чтобы ошибки в нем не устанавливали isInvalid
        if (onSuccess) {
          try {
            await onSuccess(payload);
          } catch (successError) {
            // Ошибки в onSuccess не должны влиять на isInvalid, так как авторизация прошла успешно
            console.error('Error in onSuccess callback:', successError);
          }
        }
      } catch (error) {
        // Ошибка авторизации - устанавливаем isInvalid
        isInvalid.value = true;
        await onError?.(error);
      }
    }
  });

  const reset = () => {
    isInvalid.value = false;
    code.value = null;
  };

  return {
    code,
    isInvalid,
    reset
  };
};
