import { siteConfig } from '../config/site'
import Hero from '../features/home/Hero'
import CategoryGrid from '../features/home/CategoryGrid'
import ProductSection from '../features/home/ProductSection'
import GiftsBanner from '../features/home/GiftsBanner'
import WhyChooseUs from '../features/home/WhyChooseUs'
import Reviews from '../features/home/Reviews'
import InstagramSection from '../features/home/InstagramSection'
import { getFeaturedProducts, getNewProducts } from '../services/productService'
import { useTranslation } from 'react-i18next'
import { useLocalized } from '../hooks/useLocalized'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  const { t } = useTranslation()
  const l = useLocalized()

  usePageTitle(`${siteConfig.brandName} | ${l(siteConfig.tagline)}`)

  return (
    <div className="space-y-20">
      <Hero />
      <CategoryGrid />
      <ProductSection
        title={t('home.bestSellers.title')}
        products={getFeaturedProducts().slice(0, 4)}
        viewAllTo="/shop"
      />
      <ProductSection
        title={t('home.newArrivals.title')}
        products={getNewProducts().slice(0, 4)}
        viewAllTo="/shop?sort=newest"
      />
      <GiftsBanner />
      <WhyChooseUs />
      <Reviews />
      <InstagramSection />
    </div>
  )
}
