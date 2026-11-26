import { useTranslation } from 'react-i18next'
import type { LocalizedText } from '../types'

export function useLocalized() {
  const { i18n } = useTranslation()
  const lang = i18n.language === 'en' ? 'en' : 'ar'
  return (text: LocalizedText) => text[lang]
}
