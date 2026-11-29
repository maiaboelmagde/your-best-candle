import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Check, Info } from 'lucide-react'
import { siteConfig } from '../config/site'
import { useCart } from '../features/cart/cartContext'
import ProductPicker from '../features/customize/ProductPicker'
import ColorSelector from '../features/products/selectors/ColorSelector'
import ScentSelector from '../features/products/selectors/ScentSelector'
import QuantitySelector from '../features/products/selectors/QuantitySelector'
import { getCustomizableProducts } from '../services/productService'
import { useLocalized } from '../hooks/useLocalized'
import { useFormatPrice } from '../hooks/useFormatPrice'
import { usePageTitle } from '../hooks/usePageTitle'

const NAME_MAX = 30
const NOTES_MAX = 300
const customizable = getCustomizableProducts()

export default function Customize() {
  const { t } = useTranslation()
  const l = useLocalized()
  const formatPrice = useFormatPrice()
  const { addItem } = useCart()
  const [params, setParams] = useSearchParams()

  const [colorId, setColorId] = useState('')
  const [scentId, setScentId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [customName, setCustomName] = useState('')
  const [notes, setNotes] = useState('')
  const [nameError, setNameError] = useState(false)
  const [added, setAdded] = useState(false)

  usePageTitle(`${t('customize.title')} | ${siteConfig.brandName}`)

  const product =
    customizable.find((p) => p.slug === params.get('product')) ?? customizable[0]

  if (!product) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <p className="text-brown/70">{t('customize.noProducts')}</p>
      </section>
    )
  }

  // Selections that don't exist on the current product fall back to its first option
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0]
  const scent = product.scents.find((s) => s.id === scentId) ?? product.scents[0]
  const cleanName = customName.trim()

  const selectProduct = (slug: string) => {
    setParams({ product: slug }, { replace: true })
    setNameError(false)
    setAdded(false)
  }

  const handleAdd = () => {
    if (product.supportsName && cleanName.length < 2) {
      setNameError(true)
      document.getElementById('customName')?.focus()
      return
    }

    addItem({
      product,
      quantity,
      colorId: color?.id,
      scentId: scent?.id,
      customName: product.supportsName ? cleanName : undefined,
      customNotes: notes,
    })
    setNameError(false)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 5000)
  }

  const summaryRows = [
    color && { label: t('cart.color'), value: l(color.name) },
    scent && { label: t('cart.scent'), value: l(scent.name) },
    product.supportsName && cleanName && { label: t('cart.customName'), value: cleanName },
    notes.trim() && { label: t('cart.notes'), value: notes.trim() },
  ].filter(Boolean) as { label: string; value: string }[]

  const inputClass = (invalid: boolean) =>
    `w-full rounded-sm border bg-cream px-3 py-2.5 text-sm outline-none transition-colors duration-300 focus:border-accent ${
      invalid ? 'border-danger' : 'border-brown/30'
    }`

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="animate-fade-up">
        <h1 className="text-4xl md:text-5xl">{t('customize.title')}</h1>
        <div className="my-4 h-px w-12 bg-gold" />
        <p className="text-brown/80">{t('customize.subtitle')}</p>
      </header>

      <div className="mt-6 flex items-start gap-3 border border-gold bg-accent-soft p-4 text-sm">
        <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
        <p>{t('customize.notice')}</p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <div className="space-y-4">
            <h2 className="text-2xl">
              <span className="text-accent">1.</span> {t('customize.stepProduct')}
            </h2>
            <ProductPicker
              label={t('customize.stepProduct')}
              products={customizable}
              value={product.slug}
              onChange={selectProduct}
            />
          </div>

          {(product.colors.length > 0 || product.scents.length > 0) && (
            <div className="space-y-5">
              <h2 className="text-2xl">
                <span className="text-accent">2.</span> {t('customize.stepOptions')}
              </h2>
              {product.colors.length > 0 && (
                <ColorSelector
                  label={t('product.color')}
                  colors={product.colors}
                  value={color.id}
                  onChange={setColorId}
                />
              )}
              {product.scents.length > 0 && (
                <ScentSelector
                  label={t('product.scent')}
                  scents={product.scents}
                  value={scent.id}
                  onChange={setScentId}
                />
              )}
            </div>
          )}

          <div className="space-y-5">
            <h2 className="text-2xl">
              <span className="text-accent">3.</span> {t('customize.stepPersonalize')}
            </h2>

            {product.supportsName && (
              <div>
                <label htmlFor="customName" className="mb-1.5 block text-sm">
                  {t('customize.name')}
                </label>
                <input
                  id="customName"
                  value={customName}
                  maxLength={NAME_MAX}
                  onChange={(e) => {
                    setCustomName(e.target.value)
                    setNameError(false)
                  }}
                  aria-invalid={nameError}
                  aria-describedby={nameError ? 'customName-error' : undefined}
                  className={inputClass(nameError)}
                />
                {nameError ? (
                  <p id="customName-error" role="alert" className="mt-1 text-xs text-danger">
                    {t('customize.errors.name')}
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-brown/60">{t('customize.nameHint')}</p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="customNotes" className="mb-1.5 block text-sm">
                {t('customize.notes')}
              </label>
              <textarea
                id="customNotes"
                rows={4}
                value={notes}
                maxLength={NOTES_MAX}
                onChange={(e) => setNotes(e.target.value)}
                className={inputClass(false)}
              />
              <p className="mt-1 flex justify-between text-xs text-brown/60">
                <span>{t('customize.notesHint')}</span>
                <span dir="ltr">
                  {notes.length}/{NOTES_MAX}
                </span>
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm">{t('product.quantity')}</p>
              <QuantitySelector value={quantity} onChange={setQuantity} />
            </div>
          </div>
        </div>

        <aside className="h-fit space-y-4 border border-gold p-6 lg:sticky lg:top-24">
          <h2 className="text-2xl">{t('customize.summary')}</h2>

          <div className="aspect-square overflow-hidden bg-ivory">
            <img src={product.images[0]} alt={l(product.name)} className="h-full w-full object-cover" />
          </div>

          <div>
            <p className="text-xl leading-tight">{l(product.name)}</p>
            <p className="mt-1 text-sm text-brown/80">
              {formatPrice(product.price)} × {quantity}
            </p>
          </div>

          {summaryRows.length > 0 && (
            <dl className="space-y-1 border-t border-brown/15 pt-3 text-sm">
              {summaryRows.map((r) => (
                <div key={r.label} className="flex gap-1.5">
                  <dt className="text-brown/70">{r.label}:</dt>
                  <dd className="break-words">{r.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="flex justify-between border-t border-gold pt-3 text-lg">
            <span>{t('checkout.total')}</span>
            <span>{formatPrice(product.price * quantity)}</span>
          </p>

          {!product.inStock && (
            <p className="text-sm text-danger">{t('customize.unavailable')}</p>
          )}

          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t('customize.addToCart')}
          </button>

          <div role="status" className="min-h-5 text-sm">
            {added && (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-accent">
                <span className="inline-flex items-center gap-1.5">
                  <Check size={16} aria-hidden="true" />
                  {t('customize.added')}
                </span>
                <Link to="/cart" className="btn-ghost">
                  {t('customize.viewCart')}
                </Link>
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}
