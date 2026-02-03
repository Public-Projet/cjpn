// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Modules
  modules: [
    ['nuxt-gtag', {
      // CHNAGER
      id: 'G-S2H4ZNE84G',
      enabled: true
    }],
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
  ],

  site: {
    url: 'https://cjpn.bj',
    name: 'CJPN',
  },

  sitemap: {
    xslColumns: [
      { label: 'URL', width: '50%' },
      { label: 'Last Modified', select: 'sitemap:lastmod', width: '25%' },
      { label: 'Priority', select: 'sitemap:priority', width: '12.5%' },
      { label: 'Change Frequency', select: 'sitemap:changefreq', width: '12.5%' },
      { label: 'Hreflangs', select: 'count(xhtml:link)', width: '25%' },
    ],
  },

  css: ['~/assets/css/main.css'],

  // Configuration
  app: {
    head: {
      title: 'CJPN - Creuset des Jeunes de Porto-Novo',
      htmlAttrs: {
        lang: 'fr'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description', content: 'Le Creuset des Jeunes de Porto-Novo (CJPN) - Association de jeunesse dynamique œuvrant pour le développement local, la culture et l\'environnement à Porto-Novo, Bénin.'
        },
        { name: 'author', content: 'CJPN' },
        { name: 'keywords', content: 'CJPN, Porto-Novo, jeunesse, engagement citoyen, développement durable, culture béninoise, solidarité, innovation sociale, Bénin' },
        { name: 'google-site-verification', content: 'OdKxHpVkBSxk0mj4vD4OTmZPdVi5pWzyCu4QPIMHy9A' },
        { name: 'theme-color', content: '#2E7D32' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://cjpn.bj' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap'
        }
      ]
    }
  },

  googleFonts: {
    display: 'swap',
    families: {
      'Popins': [600, 700, 800, 900],
      'Inter': [100, 200, 300, 400, 500, 600, 700, 800, 900],
      'Open+Sans': [300, 400, 500, 600, 700, 800],
    }
  },

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: true
  },

  runtimeConfig: {
    mailHost: process.env.MAIL_HOST,
    mailPort: process.env.MAIL_PORT ? parseInt(process.env.MAIL_PORT) : 587,
    mailUser: process.env.MAIL_USER,
    mailPass: process.env.MAIL_PASS,
    mailFrom: process.env.MAIL_FROM,
    adminEmail: process.env.ADMIN_EMAIL,
  }
})
