import type { Product } from '../../types'
import { useLocalized } from '../../hooks/useLocalized'
import { useFormatPrice } from '../../hooks/useFormatPrice'

interface Props {
  label: string
  products: Product[]
  value: string
  onChange: (slug: string) => void
}

export default function ProductPicker({ label, products, value, onChange }: Props) {
  const l = useLocalized()
  const formatPrice = useFormatPrice()

  return (
    <fieldset>
      <legend className="sr-only">{label}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {products.map((p) => (
          <label key={p.id} className="cursor-pointer">
            <input
              type="radio"
              name="product"
              value={p.slug}
              checked={value === p.slug}
              onChange={() => onChange(p.slug)}
              className="peer sr-only"
            />
            <span className="flex items-center gap-3 border border-brown/30 p-3 transition-colors duration-300 hover:border-accent peer-checked:border-accent peer-checked:bg-accent-soft peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
              <img src={p.images[0]} alt="" className="h-14 w-14 shrink-0 bg-ivory object-cover" />
              <span>
                <span className="block text-lg leading-tight">{l(p.name)}</span>
                <span className="block text-sm text-brown/70">{formatPrice(p.price)}</span>
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
