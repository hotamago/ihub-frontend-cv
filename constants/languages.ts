/**
 * Supported languages configuration
 * Add new languages here for easy expansion
 */
export interface Language {
  code: string
  name: string
  nativeName: string
  flag: string
  rtl?: boolean
  dateFormat?: string
  numberFormat?: string
}

export const SUPPORTED_LANGUAGES: Language[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇺🇸',
    rtl: false,
    dateFormat: 'MM/dd/yyyy',
    numberFormat: 'en-US'
  },
  {
    code: 'vi',
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    flag: '🇻🇳',
    rtl: false,
    dateFormat: 'dd/MM/yyyy',
    numberFormat: 'vi-VN'
  },
  {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    rtl: false,
    dateFormat: 'yyyy/MM/dd',
    numberFormat: 'ja-JP'
  }
  // To add a new language, simply add an object like this:
  // {
  //   code: 'fr',
  //   name: 'French',
  //   nativeName: 'Français',
  //   flag: '🇫🇷',
  //   rtl: false,
  //   dateFormat: 'dd/MM/yyyy',
  //   numberFormat: 'fr-FR'
  // }
]

/**
 * Default language configuration
 */
export const DEFAULT_LANGUAGE = 'vi'

/**
 * Language codes only for easy access
 */
export const LANGUAGE_CODES = SUPPORTED_LANGUAGES.map(lang => lang.code)

/**
 * Language map for quick lookup
 */
export const LANGUAGE_MAP = SUPPORTED_LANGUAGES.reduce((map, lang) => {
  map[lang.code] = lang
  return map
}, {} as Record<string, Language>)

/**
 * Get language by code
 */
export const getLanguage = (code: string): Language | undefined => {
  return LANGUAGE_MAP[code]
}

/**
 * Check if language code is supported
 */
export const isLanguageSupported = (code: string): boolean => {
  return LANGUAGE_CODES.includes(code)
}

/**
 * Get language options for select/dropdown components
 */
export const getLanguageOptions = () => {
  return SUPPORTED_LANGUAGES.map(lang => ({
    label: `${lang.flag} ${lang.nativeName}`,
    value: lang.code,
    code: lang.code,
    name: lang.name,
    nativeName: lang.nativeName,
    flag: lang.flag
  }))
} 