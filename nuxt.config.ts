export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-site-config',
  ],

  site: {
    url: 'https://kolb-remodeling-lincoln.netlify.app',
    name: 'Kolb Remodeling Inc.',
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        {
          rel: 'preload',
          as: 'style',
          href: 'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;500;600;700&family=Cabin:wght@400;500;600;700&display=swap',
          onload: "this.onload=null;this.rel='stylesheet'",
        },
      ],
      noscript: [
        {
          innerHTML:
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;500;600;700&family=Cabin:wght@400;500;600;700&display=swap">',
        },
      ],
    },
  },

  sitemap: {
    exclude: ['/proposal'],
  },

  nitro: {
    preset: 'netlify',
    prerender: {
      routes: ['/'],
      crawlLinks: true,
    },
  },

  compatibilityDate: '2025-01-01',
})
