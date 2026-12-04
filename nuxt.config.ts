// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      cloudflareBeaconToken: 'b8832e5dee764959abba84280b938061',
    },
  },
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'robots', content: 'index, follow, max-image-preview:large' }],
      link: [{ rel: 'canonical', href: 'https://signature.ecostudios.dev/' }],
    },
  },
  modules: ["@nuxt/ui", "nuxt-signature-pad"]
})
