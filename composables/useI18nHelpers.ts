import { SUPPORTED_LANGUAGES } from "~/constants/languages";

const LOCALE_STORAGE_KEY = "ihub-locale";
const LOCALE_COOKIE_KEY = "nuxt-i18n";

export const useI18nHelpers = () => {
  const { locale, locales, setLocale, t: originalT } = useI18n();

  // Current language computed property
  const currentLanguage = computed(() => {
    return (
      SUPPORTED_LANGUAGES.find((lang) => lang.code === locale.value) ||
      SUPPORTED_LANGUAGES[0]
    );
  });

  // Available languages
  const availableLanguages = computed(() => {
    return SUPPORTED_LANGUAGES;
  });

  // Save locale to localStorage and cookie
  const saveLocaleToStorage = (localeCode: string) => {
    if (typeof window !== "undefined") {
      try {
        // Save to localStorage
        localStorage.setItem(LOCALE_STORAGE_KEY, localeCode);

        // Save to cookie with 1 year expiration
        const expires = new Date();
        expires.setFullYear(expires.getFullYear() + 1);
        document.cookie = `${LOCALE_COOKIE_KEY}=${localeCode}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
      } catch (error) {
        console.warn("Failed to save locale to storage:", error);
      }
    }
  };

  // Load locale from localStorage or cookie
  const loadLocaleFromStorage = (): string | null => {
    if (typeof window !== "undefined") {
      try {
        // Try localStorage first
        const storedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
        if (
          storedLocale &&
          SUPPORTED_LANGUAGES.some((lang) => lang.code === storedLocale)
        ) {
          return storedLocale;
        }

        // Fallback to cookie
        const cookies = document.cookie.split(";");
        for (const cookie of cookies) {
          const [name, value] = cookie.trim().split("=");
          if (name === LOCALE_COOKIE_KEY) {
            const cookieLocale = decodeURIComponent(value);
            if (
              SUPPORTED_LANGUAGES.some((lang) => lang.code === cookieLocale)
            ) {
              return cookieLocale;
            }
          }
        }
      } catch (error) {
        console.warn("Failed to load locale from storage:", error);
      }
    }
    return null;
  };

  // Initialize locale from storage
  const initializeLocaleFromStorage = async () => {
    if (typeof window !== "undefined") {
      const storedLocale = loadLocaleFromStorage();
      if (storedLocale && storedLocale !== locale.value) {
        try {
          await setLocale(storedLocale as "en" | "vi" | "ja");
        } catch (error) {
          console.warn("Failed to initialize locale from storage:", error);
        }
      }
    }
  };

  // Switch language function (no path navigation)
  const switchLanguage = async (newLocale: string) => {
    try {
      // Validate the locale
      const supportedLocale = SUPPORTED_LANGUAGES.find(
        (lang) => lang.code === newLocale
      );
      if (!supportedLocale) {
        console.warn(`Unsupported locale: ${newLocale}`);
        return;
      }

      // Set the new locale
      await setLocale(newLocale as "en" | "vi" | "ja");

      // Save to storage
      saveLocaleToStorage(newLocale);

      // Optional: Reload the page to ensure all translations are properly updated
      // This can be removed if you prefer instant switching without reload
      if (typeof window !== "undefined") {
        // Use nextTick to ensure the locale is set before reloading
        await nextTick();
        window.location.reload();
      }
    } catch (error) {
      console.error("Error switching language:", error);
    }
  };

  // Switch language without reload (instant switching)
  const switchLanguageInstant = async (newLocale: string) => {
    try {
      // Validate the locale
      const supportedLocale = SUPPORTED_LANGUAGES.find(
        (lang) => lang.code === newLocale
      );
      if (!supportedLocale) {
        console.warn(`Unsupported locale: ${newLocale}`);
        return;
      }

      // Set the new locale
      await setLocale(newLocale as "en" | "vi" | "ja");

      // Save to storage
      saveLocaleToStorage(newLocale);
    } catch (error) {
      console.error("Error switching language:", error);
    }
  };

  // Enhanced translation function that handles empty strings
  const t = (key: string, values?: Record<string, unknown>): string => {
    try {
      const translation = values ? originalT(key, values) : originalT(key);

      // If translation is empty, null, or undefined, return the key
      if (
        !translation ||
        (typeof translation === "string" && translation.trim() === "")
      ) {
        return key;
      }

      return String(translation);
    } catch (error) {
      // If translation fails, return the key
      console.warn(`Translation failed for key: ${key}`, error);
      return key;
    }
  };

  // Get locale display name
  const getLocaleDisplayName = (localeCode: string): string => {
    const language = SUPPORTED_LANGUAGES.find(
      (lang) => lang.code === localeCode
    );
    return language ? language.nativeName : localeCode;
  };

  // Check if locale is RTL
  const isRTL = computed(() => {
    return currentLanguage.value?.rtl === true;
  });

  // Check if a translation exists and is not empty
  const hasTranslation = (key: string): boolean => {
    try {
      const translation = originalT(key);
      return !!(
        translation &&
        typeof translation === "string" &&
        translation.trim() !== ""
      );
    } catch {
      return false;
    }
  };

  // Auto-initialize locale from storage on client-side
  // Note: We handle this in a plugin instead to ensure it runs once on app startup

  return {
    // State
    locale: readonly(locale),
    locales,
    currentLanguage,
    availableLanguages,
    isRTL,

    // Enhanced translation function
    t,
    hasTranslation,

    // Actions
    switchLanguage,
    switchLanguageInstant,
    setLocale,
    getLocaleDisplayName,
    saveLocaleToStorage,
    loadLocaleFromStorage,
    initializeLocaleFromStorage,
  };
};
