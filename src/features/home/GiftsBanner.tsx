import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function GiftsBanner() {
  const { t } = useTranslation()

  return (
    <section className="bg-accent text-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <p className="text-xs text-ivory ltr:uppercase ltr:tracking-[0.14em]">{t('home.gifts.label')}</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-4xl md:text-5xl">{t('home.gifts.title')}</h2>
        <div className="mx-auto my-5 h-px w-12 bg-gold" />
        <p className="mx-auto max-w-xl text-cream/85">{t('home.gifts.body')}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/gifts"
            className="bg-cream px-6 py-3 text-sm text-brown transition-colors duration-300 hover:bg-ivory"
          >
            {t('home.gifts.browse')}
          </Link>
          <Link
            to="/customize"
            className="border border-cream/60 px-6 py-3 text-sm transition-colors duration-300 hover:border-cream hover:bg-cream/10"
          >
            {t('home.gifts.customize')}
          </Link>
        </div>
      </div>
    </section>
  )
}
