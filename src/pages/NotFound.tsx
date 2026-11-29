import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '../hooks/usePageTitle'
import { siteConfig } from '../config/site'

export default function NotFound() {
  const { t } = useTranslation()
  usePageTitle(`${t('pages.notFound')} | ${siteConfig.brandName}`)

  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-heading-en text-7xl text-gold">404</p>
      <h1 className="mt-4 text-3xl">{t('pages.notFound')}</h1>
      <p className="mt-2 text-brown/70">{t('common.notFoundBody')}</p>
      <Link to="/" className="btn-primary mt-8">
        {t('common.backHome')}
      </Link>
    </section>
  )
}
