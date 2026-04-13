import { navigateTo } from 'nuxt/app';

export default function useApi(baseurl) {
  const baseURL = baseurl || '/api';

  return $fetch.create({
    baseURL,
    onRequestError: async ({ error }) => {
      console.error(error);
    },
    onResponseError: async ({ response }) => {
      if (response.status === 401) {
        // Пропускаем редирект для OTP запросов (пользователь может повторно ввести код)
        const skipRedirect = response._request.headers.get('X-Skip-Auth-Redirect');
        if (!skipRedirect) {
          navigateTo('/');
        }
      }
      response.status ? errorHandler(response.status) : errorHandler(408);
    }
  });
}

const errorHandler = (code) => {
  // Возвращаем ошибку без вызова showError
  // Это позволяет обрабатывать ошибки в вызывающем коде
  return Promise.reject(
    createError({
      statusCode: code,
      message: 'Error'
    })
  );
};
