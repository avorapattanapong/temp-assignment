import { createI18n } from 'vue-i18n'
import en from '../locales/en.json'

const fallbackLocale = 'en'

const supportedLocales = ['en', 'es']

const browserLocale =
  typeof window !== 'undefined' ? navigator.language.split('-')[0] : fallbackLocale
const initialLocale = supportedLocales.includes(browserLocale) ? browserLocale : fallbackLocale

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: initialLocale,
  fallbackLocale,
  messages: {
    en,
  },
})

export default i18n
export { supportedLocales, fallbackLocale }
