import { useTranslation } from 'react-i18next'

export default function PlaceholderPage({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation()
  return (
    <section className="mx-auto max-w-6xl animate-fade-up px-4 py-16">
      <h1 className="text-4xl">{t(titleKey)}</h1>
      <div className="my-4 h-px w-12 bg-gold" />
      <p className="opacity-70">{t('comingSoon')}</p>
    </section>
  )
}
