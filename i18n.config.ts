import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "~/constants/languages";

export default defineI18nConfig(() => ({
  legacy: false,
  globalInjection: true,
  // Disable HTML escaping to allow HTML tags in translations
  escapeParameterHtml: false,
  // Additional formatting options for HTML content
  formatFallbackMessages: true,
  // Allow HTML interpolation
  allowHtmlInMessage: true,
  // Control missing warnings - disable in production for cleaner logs
  missingWarn: process.env.NODE_ENV === "development",
  fallbackWarn: process.env.NODE_ENV === "development",
  // Set default locale
  locale: DEFAULT_LANGUAGE,
  fallbackLocale: DEFAULT_LANGUAGE,
  // Support all configured locales
  availableLocales: SUPPORTED_LANGUAGES.map((lang) => lang.code),
  // Locale detection and persistence
  detectBrowserLanguage: false, // We'll handle this manually
}));
