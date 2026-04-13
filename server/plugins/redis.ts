import redisDriver from 'unstorage/drivers/redis';
import memoryDriver from 'unstorage/drivers/memory';

export default defineNitroPlugin(async () => {
  const storage = useStorage();

  const redisHost = process.env.NUXT_REDIS_HOST;
  const redisPort = Number(process.env.NUXT_REDIS_PORT) || 6379;

  if (!import.meta.dev && redisHost) {
    try {
      await storage.mount(
        'api-cache',
        redisDriver({
          host: redisHost,
          port: redisPort,
          family: 4,
          ttl: 86400,
          retryStrategy: (times: number) => Math.min(times * 100, 3000)
        })
      );

      console.log(`[Nitro] Redis successfully mounted to "api-cache"`);
    } catch (e) {
      console.error('[Nitro] Failed to mount Redis storage:', e);
    }
  } else {
    await storage.mount('api-cache', memoryDriver());
    console.log('[Nitro] Using Memory driver for "apiCache"');
  }
});
