import { SUPPORTED_LANGUAGES } from "~/constants/languages";

export default defineNuxtPlugin(async (nuxtApp) => {
  // Initialize locale from storage on app startup
  // Use nuxtApp context instead of useI18nHelpers to avoid calling composables outside setup

  const loadLocaleFromStorage = (): string | null => {
    if (typeof window !== "undefined") {
      try {
        // Try localStorage first
        const storedLocale = localStorage.getItem("ihub-locale");
        if (storedLocale) {
          return storedLocale;
        }

        // Fallback to cookie
        const cookies = document.cookie.split(";");
        for (const cookie of cookies) {
          const [name, value] = cookie.trim().split("=");
          if (name === "nuxt-i18n") {
            const cookieLocale = decodeURIComponent(value);
            return cookieLocale;
          }
        }
      } catch (error) {
        console.warn("Failed to load locale from storage:", error);
      }
    }
    return null;
  };

  try {
    const storedLocale = loadLocaleFromStorage();
    if (storedLocale) {
      // Validate the locale against supported languages
      const isValidLocale = SUPPORTED_LANGUAGES.some(
        (lang) => lang.code === storedLocale
      );
      if (isValidLocale) {
        // Access i18n through nuxtApp's vueApp
        const i18n = nuxtApp.vueApp.config.globalProperties.$i18n;
        if (i18n && i18n.locale && storedLocale !== i18n.locale) {
          // Set the locale using the i18n instance with proper type casting
          await i18n.setLocale(storedLocale as "en" | "vi" | "ja");
        }
      }
    }
  } catch (error) {
    console.warn("Failed to initialize locale from storage:", error);
  }
});
