// https://nuxt.com/docs/api/configuration/nuxt-config
import svgLoader from 'vite-svg-loader';

const yandexMetrikaId =
  process.env.NUXT_PUBLIC_YANDEX_METRIKA_ID || process.env.YANDEX_METRIKA_ID;

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  ssr: true,
  debug: false,
  devtools: { enabled: false },
  features: {
    //noScripts: true
    inlineStyles: false,
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/assets/styles/tools/_mixins.scss" as *;`,
          api: 'modern-compiler'
        }
      }
    },
    build: {
      minify: 'terser',
      chunkSizeWarningLimit: 500,
      cssCodeSplit: false,
    },
    plugins: [svgLoader({ svgo: false })
    ]
  },

  css: ['@/assets/styles/main.scss'],

  app: {
    head: {
      htmlAttrs: {
        lang: 'ru'
      },

      title: 'Демо: каталог вузов и колледжей (портфолио)',

      meta: [
        { charset: 'utf-8' },
        // eslint-disable-next-line max-len
        {
          name: 'viewport',
          content:
            'viewport-fit=cover, width=device-width, initial-scale=1, user-scalable=1, minimum-scale=1, maximum-scale=5'
        },
        {
          name: 'description',
          content:
            'Демонстрационный фронтенд для портфолио. Контент и идентификация заказчика удалены или заменены.'
        },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: '#fff' },
        {
          name: 'apple-mobile-web-app-status-bar-style',
          content: 'black-translucent'
        }
      ],

      link: [
        { rel: 'shortcut icon', href: '/favicon/favicon.ico' },
        { rel: 'icon', type:'image/svg+xml', href: '/favicon/favicon.svg' },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '96x96',
          href: '/favicon/favicon-96x96.png',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/favicon/apple-touch-icon.png'
        },
        {
          rel: 'manifest',
          href: '/favicon/site.webmanifest'
        }
      ]
    }
  },

  modules: [
  '@pinia/nuxt',
  '@hebilicious/vue-query-nuxt',
  'nuxt-lodash',
  'nuxt-swiper',
  'nuxt-viewport',
  'nuxt-vitalizer',
  '@nuxt/image',
  ...(yandexMetrikaId ? ['nuxt-yandex-metrika'] : []),
  '@nuxtjs/robots',
  '@nuxtjs/critters',
  'nuxt-delay-hydration'
  ],

  ...(yandexMetrikaId
    ? {
        yandexMetrika: {
          id: yandexMetrikaId,
          debug: process.env.NODE_ENV !== 'production',
          cdn: false,
          options: {
            webvisor: true,
            clickmap: true,
            trackLinks: true,
            accurateTrackBounce: true,
          },
        },
      }
    : {}),

  robots: {
    disallow: '/',
  },

  delayHydration: {
    mode: 'mount',
    debug: process.env.NODE_ENV !== 'production'
  },

  vitalizer: {
    // Remove the render-blocking entry CSS
    // disableStylesheets: 'entry', // Disabled - critters will handle critical CSS
    disablePrefetchLinks: true
  },

  critters: {
    config: {
    // Automatically inline critical CSS
    preload: 'swap',
    pruneSource: false
    },
  },

  pinia: {
    storesDirs: ['./store/**']
  },

  nitro: {
    compressPublicAssets: {
      brotli: true
    },
    minify: true,
  },

  plugins: [
    { src: './plugins/yandex-map.js', mode: 'client' },
    { src: './plugins/gtm.client.js', mode: 'client' },
    { src: './plugins/ym-stub.client.js', mode: 'client' },
  ],

  viewport: {
    breakpoints: {
      desktop: 1024,
      desktopMedium: 1280,
      tablet: 768,
      mobile: 320,
      mobileMedium: 375,
      mobileWide: 576
    }
  },

  runtimeConfig: {
    redis: {
      host: '',
      port: ''
    },
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '',
      gtmId: process.env.NUXT_PUBLIC_GTM_ID || '',
      yMapApiKey:
        process.env.NUXT_PUBLIC_Y_MAP_API_KEY || process.env.Y_MAP_API_KEY || '',
      api: process.env.NUXT_PUBLIC_API_URL || process.env.VITE_APP_API_URL || '',
      yandexMetrika: {
        id:
          process.env.NUXT_PUBLIC_YANDEX_METRIKA_ID ||
          process.env.YANDEX_METRIKA_ID ||
          '',
      },
    }
  },

  experimental: {
    restoreState: true,
    renderJsonPayloads: false,
    payloadExtraction: true,
    defaults: {
      nuxtLink: {
        trailingSlash: 'append',
        prefetch: false
      }
    }
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth'
    }
  },

  nuxtQuery: {
    autoImports: ['useQuery', 'useMutation'],
    devtools: true,
    queryClientOptions: {
      defaultOptions: {
        queries: {
          staleTime: 60000 * 60 * 12,
          refetchOnWindowFocus: false,
          retry: false,
          throwOnError: true,
        },
        mutations: {
          // Для мутаций явно ставим false, чтобы ошибки обрабатывались локально
          throwOnError: false,
        }
      }
    },
  },
});
