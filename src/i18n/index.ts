import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ar from './locales/ar.json'

const saved = localStorage.getItem('lang')

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: saved === 'en' ? 'en' : 'ar', // Arabic is the default
  fallbackLng: 'ar',
  interpolation: { escapeValue: false },
})

// Keep <html lang> and <html dir> in sync with the language
const applyLanguage = (lng: string) => {
  document.documentElement.lang = lng
  document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr'
  localStorage.setItem('lang', lng)
}

applyLanguage(i18n.language)
i18n.on('languageChanged', applyLanguage)

export default i18n
