// https://nuxt.com/docs/api/configuration/nuxt-config
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "./constants/languages";
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: true },

  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],

  app: {
    pageTransition: {
      name: "page",
      mode: "out-in",
    },
    layoutTransition: {
      name: "layout",
      mode: "out-in",
    },
  },

  image: {
    provider: "ipx",
  },

  css: [
    "~/assets/css/global.css",
    "~/assets/css/variables.css",
    "~/assets/css/parallax.css",
    "~/assets/css/news.css",
  ],

  // SSR: false for development, true for build/production
  ssr: process.env.NODE_ENV !== "development",

  typescript: {
    shim: false,
  },

  build: {
    transpile: ["vuetify"],
  },

  vite: {
    define: {
      "process.env.DEBUG": false,
    },
    plugins: [tailwindcss()],
  },

  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxtjs/i18n",
    "@nuxt/content",
    "nuxt-toast",
    "@nuxtjs/mdc",
  ],

  // Internationalization configuration
  i18n: {
    locales: SUPPORTED_LANGUAGES.map((lang) => ({
      code: lang.code,
      name: lang.nativeName,
      file: `${lang.code}.json`,
    })),
    lazy: true,
    langDir: "locales/",
    defaultLocale: DEFAULT_LANGUAGE,
    strategy: "no_prefix",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "nuxt-i18n",
      cookieDomain: null,
      cookieSecure: false,
      redirectOn: "no prefix",
      alwaysRedirect: false,
      fallbackLocale: DEFAULT_LANGUAGE,
    },
    // Enable HTML support in translations
    compilation: {
      strictMessage: false,
      escapeHtml: false,
    },
  },

  // Runtime config for API connection
  runtimeConfig: {
    public: {
      // API base URL configuration
      // Production: https://ihub-api.xpath.asia
      // Development: http://localhost:8000
      apiBase:
        process.env.API_BASE_URL ||
        (process.env.NODE_ENV === "production"
          ? "https://ihub-api.xpath.asia"
          : "http://localhost:8580"),
      apiVersion: process.env.API_VERSION || "v1.0", // Default API version

      // Environment indicator
      environment: process.env.NODE_ENV || "development",
    },
  },

  // Development server configuration
  devServer: {
    port: 3000,
  },

  // Nitro configuration for production
  nitro: {
    // Configure CORS for API calls
    experimental: {
      wasm: true,
    },
  },
});