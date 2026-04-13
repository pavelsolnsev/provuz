import { joinURL } from 'ufo';

const fetchWithCache = defineCachedFunction(
  async (targetUrl: string, event: any) => {
    setResponseHeader(event, 'X-Cache-Status', 'HIT');
    return await $fetch(targetUrl, {
      headers: getHeaders(event) as Record<string, string>,
      method: 'GET'
    });
  },
  {
    base: 'api-cache',
    name: 'items',
    maxAge: 300,
    swr: true,
    getKey: (targetUrl, event) => {
      const fullUrl = event.node.req.url || '/';
      return fullUrl.replace(/[/]/g, ':').replace(/[?]/g, '_');
    }
  }
);

export default defineEventHandler(async (event) => {
  const proxyUrl = useRuntimeConfig().public.api;
  if (!proxyUrl || typeof proxyUrl !== 'string') {
    throw createError({
      statusCode: 503,
      statusMessage: 'API URL is not configured (set NUXT_PUBLIC_API_URL in .env)',
    });
  }
  const target = joinURL(proxyUrl, event.path);
  const query = getQuery(event);
  setResponseHeader(event, 'X-Cache-Status', 'HIT');

  const fetchDirectly = async (status: 'MISS' | 'PURGED') => {
    setResponseHeader(event, 'X-Cache-Status', status);
    try {
      return await $fetch(target, {
        method: event.method,
        headers: getHeaders(event) as Record<string, string>,
        body: ['POST', 'PUT', 'PATCH'].includes(event.method) ? await readBody(event) : undefined
      });
    } catch (error: any) {
      // Для 429 (rate limit) возвращаем нормальный ответ вместо ошибки
      if (error.response?.status === 429) {
        return {
          statusCode: 429,
          data: error.data
        };
      }
      removeResponseHeader(event, 'X-Cache-Status');
      throw createError({
        statusCode: error.response?.status || 500,
        data: error.data
      });
    }
  };

  const headers = getHeaders(event);

  if (headers['purge-cache-redis']) {
    try {
      const storage = useStorage('api-cache');
      const fullUrl = event.node.req.url || '/';
      const [pathname, search] = fullUrl.split('?');

      let cleanUrlForRedis = pathname;

      if (search) {
        const params = new URLSearchParams(search);
        let remainingQuery = '';
        const entries = Array.from(params.entries());

        if (entries.length > 0) {
          remainingQuery = entries
            .map(([key, value]) => {
              const decodedValue = decodeURIComponent(value);
              return decodedValue === '' ? key : `${key}=${decodedValue}`;
            })
            .join('&');

          cleanUrlForRedis += '?' + remainingQuery;
        }
      }
      const urlKey = cleanUrlForRedis.replace(/[/]/g, ':').replace(/[?]/g, '_');
      const cacheKey = `nitro:functions:items${urlKey}.json`;

      await storage.removeItem(cacheKey);
    } catch (e) {
      console.error('[Redis Error]: Failed to remove key', e);
    }
    return await fetchDirectly('PURGED');
  }

  const isAuthorized = !!headers['authorization'];

  if (process.dev || event.method !== 'GET' || isAuthorized) {
    return await fetchDirectly('MISS');
  }

  return await fetchWithCache(target, event);
});
