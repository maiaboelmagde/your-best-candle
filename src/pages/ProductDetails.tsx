import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Check } from 'lucide-react'
import type { Product } from '../types'
import { siteConfig } from '../config/site'
import ColorSelector from '../features/products/selectors/ColorSelector'
import ScentSelector from '../features/products/selectors/ScentSelector'
import QuantitySelector from '../features/products/selectors/QuantitySelector'
import ProductGallery from '../features/products/ProductGallery'
import ProductCard from '../features/products/ProductCard'
import {
  getCategories,
  getProductBySlug,
  getRelatedProducts,
} from '../services/productService'
import { useLocalized } from '../hooks/useLocalized'
import { useFormatPrice } from '../hooks/useFormatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import { useCart } from '../features/cart/cartContext'

function ProductView({ product }: { product: Product }) {
  const { t } = useTranslation()
  const l = useLocalized()
  const formatPrice = useFormatPrice()

  const [colorId, setColorId] = useState(product.colors[0]?.id ?? '')
  const [scentId, setScentId] = useState(product.scents[0]?.id ?? '')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const { addItem } = useCart();

  usePageTitle(`${l(product.name)} | ${siteConfig.brandName}`)

  const category = getCategories().find((c) => c.id === product.category)
  const related = getRelatedProducts(product)

  const handleAdd = () => {
    addItem({
      product,
      quantity,
      colorId: colorId || undefined,
      scentId: scentId || undefined,
    })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <Link
          to="/shop"
          className="mb-6 inline-flex items-center gap-2 text-sm transition-colors duration-300 hover:text-accent"
        >
          <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
          {t('product.backToShop')}
        </Link>

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div className="animate-fade-up">
            <ProductGallery images={product.images} alt={l(product.name)} />
          </div>

          <div className="animate-fade-up space-y-6" style={{ animationDelay: '100ms' }}>
            <div>
              {category && (
                <p className="mb-2 text-xs tracking-[0.14em] text-accent">{l(category.name)}</p>
              )}
              <h1 className="text-4xl leading-tight md:text-5xl">{l(product.name)}</h1>
              <div className="my-4 h-px w-12 bg-gold" />
              <p className="text-2xl">{formatPrice(product.price)}</p>
            </div>

            <p className="flex items-center gap-2 text-sm">
              <span
                className={`h-2.5 w-2.5 rounded-full ${product.inStock ? 'bg-accent' : 'bg-clay'}`}
                aria-hidden="true"
              />
              {product.inStock ? t('product.inStock') : t('product.outOfStock')}
            </p>

            <p className="leading-relaxed text-brown/85">{l(product.description)}</p>

            {product.colors.length > 0 && (
              <ColorSelector
                label={t('product.color')}
                colors={product.colors}
                value={colorId}
                onChange={setColorId}
              />
            )}

            {product.scents.length > 0 && (
              <ScentSelector
                label={t('product.scent')}
                scents={product.scents}
                value={scentId}
                onChange={setScentId}
              />
            )}

            <div>
              <p className="mb-2 text-sm">{t('product.quantity')}</p>
              <QuantitySelector value={quantity} onChange={setQuantity} />
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock || added}
              className="btn-primary inline-flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-56"
            >
              {added ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  {t('product.added')}
                </>
              ) : (
                t('product.addToCart')
              )}
            </button>

            {product.customizable && (
              <p className="text-sm text-brown/80">
                {t('product.customizable')}{' '}
                <Link
                  to={`/customize?product=${product.slug}`}
                  className="border-b border-gold transition-colors duration-300 hover:text-accent"
                >
                  {t('product.customizeLink')}
                </Link>
              </p>
            )}

            <dl className="grid grid-cols-2 gap-4 border-t border-gold pt-5 text-sm">
              <div>
                <dt className="text-brown/70">{t('product.dimensions')}</dt>
                <dd className="mt-1">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="text-brown/70">{t('product.weight')}</dt>
                <dd className="mt-1">{product.weight}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-6">
          <h2 className="text-3xl">{t('product.related')}</h2>
          <div className="my-4 h-px w-12 bg-gold" />
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default function ProductDetails() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const product = slug ? getProductBySlug(slug) : undefined

  if (!product) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h1 className="text-3xl">{t('product.notFound')}</h1>
        <Link to="/shop" className="btn-primary mt-8">
          {t('product.backToShop')}
        </Link>
      </section>
    )
  }

  return <ProductView key={product.id} product={product} />
}
