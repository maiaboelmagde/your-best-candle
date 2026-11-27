import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ShoppingBag } from 'lucide-react'
import { siteConfig } from '../config/site'
import CartItemRow from '../features/cart/CartItemRow'
import { useCart } from '../features/cart/cartContext'
import { useFormatPrice } from '../hooks/useFormatPrice'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Cart() {
  const { t } = useTranslation()
  const formatPrice = useFormatPrice()
  const { items, itemCount, subtotal } = useCart()

  usePageTitle(`${t('cart.title')} | ${siteConfig.brandName}`)

  if (items.length === 0) {
    return (
      <section className="mx-auto flex max-w-6xl animate-fade-up flex-col items-center px-4 py-24 text-center">
        <ShoppingBag size={44} className="text-gold" aria-hidden="true" />
        <h1 className="mt-5 text-3xl">{t('cart.empty')}</h1>
        <p className="mt-2 text-brown/70">{t('cart.emptyBody')}</p>
        <Link to="/shop" className="btn-primary mt-8">
          {t('cart.continue')}
        </Link>
      </section>
    )
  }

  const belowMinimum = subtotal < siteConfig.minimumOrder

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="animate-fade-up">
        <h1 className="text-4xl md:text-5xl">{t('cart.title')}</h1>
        <div className="my-4 h-px w-12 bg-gold" />
      </header>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <ul className="border-t border-brown/15 lg:col-span-2">
          {items.map((item) => (
            <CartItemRow key={item.key} item={item} />
          ))}
        </ul>

        <aside className="h-fit space-y-4 border border-gold p-6 lg:sticky lg:top-24">
          <h2 className="text-2xl">{t('cart.summary')}</h2>
          <p className="text-sm text-brown/70">{t('cart.items', { total: itemCount })}</p>

          <dl className="space-y-3 border-t border-brown/15 pt-4 text-sm">
            <div className="flex justify-between">
              <dt>{t('cart.subtotal')}</dt>
              <dd className="text-base">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{t('cart.delivery')}</dt>
              <dd className="text-end text-brown/70">{t('cart.deliveryAtCheckout')}</dd>
            </div>
          </dl>

          {belowMinimum && (
            <p role="alert" className="text-sm text-accent">
              {t('cart.minOrder', { amount: formatPrice(siteConfig.minimumOrder) })}
            </p>
          )}

          {belowMinimum ? (
            <span className="btn-primary block cursor-not-allowed text-center opacity-50" aria-disabled="true">
              {t('cart.checkout')}
            </span>
          ) : (
            <Link to="/checkout" className="btn-primary block text-center">
              {t('cart.checkout')}
            </Link>
          )}

          <Link to="/shop" className="btn-ghost">
            {t('cart.continue')}
          </Link>
        </aside>
      </div>
    </section>
  )
}
