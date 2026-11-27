import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Trash2 } from 'lucide-react'
import type { CartItem } from '../../types'
import QuantitySelector from '../products/selectors/QuantitySelector'
import { getProductBySlug } from '../../services/productService'
import { useLocalized } from '../../hooks/useLocalized'
import { useFormatPrice } from '../../hooks/useFormatPrice'
import { useCart } from './cartContext'

export default function CartItemRow({ item }: { item: CartItem }) {
  const { t } = useTranslation()
  const l = useLocalized()
  const formatPrice = useFormatPrice()
  const { updateQuantity, removeItem } = useCart()

  const product = getProductBySlug(item.slug)
  const color = product?.colors.find((c) => c.id === item.colorId)
  const scent = product?.scents.find((s) => s.id === item.scentId)

  const options = [
    color && { label: t('cart.color'), value: l(color.name) },
    scent && { label: t('cart.scent'), value: l(scent.name) },
    item.customName && { label: t('cart.customName'), value: item.customName },
    item.customNotes && { label: t('cart.notes'), value: item.customNotes },
  ].filter(Boolean) as { label: string; value: string }[]

  return (
    <li className="grid grid-cols-[96px_1fr] gap-4 border-b border-brown/15 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
      <Link to={`/products/${item.slug}`} className="block aspect-square overflow-hidden bg-ivory">
        <img src={item.image} alt="" className="h-full w-full object-cover" />
      </Link>

      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              to={`/products/${item.slug}`}
              className="text-xl leading-tight transition-colors duration-300 hover:text-accent"
            >
              {l(item.name)}
            </Link>
            <p className="mt-1 text-sm text-brown/80">{formatPrice(item.unitPrice)}</p>
          </div>

          <button
            type="button"
            onClick={() => removeItem(item.key)}
            aria-label={t('cart.remove')}
            className="grid h-9 w-9 shrink-0 place-items-center text-brown/60 transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {options.length > 0 && (
          <dl className="space-y-0.5 text-sm text-brown/80">
            {options.map((o) => (
              <div key={o.label} className="flex gap-1.5">
                <dt>{o.label}:</dt>
                <dd>{o.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <QuantitySelector
            value={item.quantity}
            onChange={(q) => updateQuantity(item.key, q)}
          />
          <p className="text-lg">{formatPrice(item.unitPrice * item.quantity)}</p>
        </div>
      </div>
    </li>
  )
}
