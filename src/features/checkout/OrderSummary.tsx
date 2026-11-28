import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { CartItem } from '../../types'
import { useLocalized } from '../../hooks/useLocalized'
import { useFormatPrice } from '../../hooks/useFormatPrice'
import { useItemOptions } from '../cart/useItemOptions'

interface Props {
  items: CartItem[]
  subtotal: number
  deliveryFee: number | null
  total: number | null
}

export default function OrderSummary({ items, subtotal, deliveryFee, total }: Props) {
  const { t } = useTranslation()
  const l = useLocalized()
  const formatPrice = useFormatPrice()
  const getOptions = useItemOptions()

  const deliveryText =
    deliveryFee === null
      ? t('checkout.chooseAreaForFee')
      : deliveryFee === 0
        ? t('checkout.free')
        : formatPrice(deliveryFee)

  return (
    <aside className="h-fit space-y-4 border border-gold p-6 lg:sticky lg:top-24">
      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl">{t('checkout.orderSummary')}</h2>
        <Link to="/cart" className="btn-ghost">
          {t('checkout.editCart')}
        </Link>
      </div>

      <ul className="divide-y divide-brown/15 border-t border-brown/15">
        {items.map((item) => {
          const options = getOptions(item)
          return (
            <li key={item.key} className="flex justify-between gap-4 py-3 text-sm">
              <div>
                <p>
                  {l(item.name)} × {item.quantity}
                </p>
                {options.length > 0 && (
                  <p className="mt-0.5 text-xs text-brown/70">
                    {options.map((o) => `${o.label}: ${o.value}`).join(' · ')}
                  </p>
                )}
              </div>
              <p className="shrink-0">{formatPrice(item.unitPrice * item.quantity)}</p>
            </li>
          )
        })}
      </ul>

      <dl className="space-y-3 border-t border-brown/15 pt-4 text-sm">
        <div className="flex justify-between">
          <dt>{t('cart.subtotal')}</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>{t('cart.delivery')}</dt>
          <dd className="text-end">{deliveryText}</dd>
        </div>
        <div className="flex justify-between border-t border-gold pt-3 text-lg">
          <dt>{t('checkout.total')}</dt>
          <dd>{total === null ? '—' : formatPrice(total)}</dd>
        </div>
      </dl>

      <p className="text-xs leading-relaxed text-brown/70">{t('checkout.notice')}</p>
    </aside>
  )
}
