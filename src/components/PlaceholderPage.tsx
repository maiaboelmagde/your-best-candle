//a temporary page, replaced one by one in later phases.

import { useTranslation } from 'react-i18next'

export default function PlaceholderPage({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation()
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold">{t(titleKey)}</h1>
      <p className="mt-2 opacity-70">{t('comingSoon')}</p>
    </section>
  )
}
