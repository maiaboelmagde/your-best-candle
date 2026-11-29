import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ProductCard from '../features/products/ProductCard'
import { getProductsByCategory } from '../services/productService'
import { siteConfig } from '../config/site'
import { usePageTitle } from '../hooks/usePageTitle'

const giftBoxes = getProductsByCategory('gift-box')

export default function Gifts() {
  const { t } = useTranslation()
  usePageTitle(`${t('gifts.title')} | ${siteConfig.brandName}`)

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="animate-fade-up">
        <h1 className="text-4xl md:text-5xl">{t('gifts.title')}</h1>
        <div className="my-4 h-px w-12 bg-gold" />
        <p className="text-brown/80">{t('gifts.subtitle')}</p>
      </header>

      {giftBoxes.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {giftBoxes.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-brown/70">{t('gifts.empty')}</p>
      )}

      <div className="mt-16 border border-gold bg-ivory/50 px-6 py-10 text-center">
        <h2 className="text-3xl">{t('gifts.customTitle')}</h2>
        <p className="mx-auto mt-3 max-w-xl text-brown/80">{t('gifts.customBody')}</p>
        <Link to="/customize" className="btn-primary mt-6">
          {t('gifts.customCta')}
        </Link>
      </div>
    </section>
  )
}
