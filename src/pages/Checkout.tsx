import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { MessageCircle } from 'lucide-react'
import { siteConfig } from '../config/site'
import { useCart } from '../features/cart/cartContext'
import Field from '../features/checkout/Field'
import OrderSummary from '../features/checkout/OrderSummary'
import { checkoutSchema, type CheckoutFormValues } from '../features/checkout/checkoutSchema'
import { calculateTotals } from '../features/checkout/checkoutUtils'
import { buildOrderMessage, buildWhatsAppUrl } from '../features/checkout/whatsapp'
import { useLocalized } from '../hooks/useLocalized'
import { useFormatPrice } from '../hooks/useFormatPrice'
import { usePageTitle } from '../hooks/usePageTitle'

const defaultValues: CheckoutFormValues = {
  fullName: '',
  phone: '',
  deliveryArea: '',
  governorate: '',
  city: '',
  address: '',
  notes: '',
}

const inputClass = (invalid: boolean) =>
  `w-full rounded-sm border bg-cream px-3 py-2.5 text-sm outline-none transition-colors duration-300 focus:border-accent ${
    invalid ? 'border-danger' : 'border-brown/30'
  }`

export default function Checkout() {
  const { t } = useTranslation()
  const l = useLocalized()
  const formatPrice = useFormatPrice()
  const navigate = useNavigate()
  const { items, subtotal, clearCart } = useCart()
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues,
  })

  usePageTitle(`${t('checkout.title')} | ${siteConfig.brandName}`)

  const { deliveryFee, total } = calculateTotals(subtotal, watch('deliveryArea'))

  // Nothing to check out (but stay on the page once the message is ready)
  if (!whatsappUrl && (items.length === 0 || subtotal < siteConfig.minimumOrder)) {
    return <Navigate to="/cart" replace />
  }

  const onSubmit = (values: CheckoutFormValues) => {
    const url = buildWhatsAppUrl(buildOrderMessage(values, items, subtotal))
    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleSentAndClear = () => {
    clearCart()
    navigate('/shop')
  }

  // helpers to avoid repeating the same props on every input
  const fieldProps = (name: keyof CheckoutFormValues) => ({
    id: name,
    className: inputClass(!!errors[name]),
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    ...register(name),
  })
  const errorText = (name: keyof CheckoutFormValues) => {
    const message = errors[name]?.message
    return message ? t(message) : undefined
  }

  if (whatsappUrl) {
    return (
      <section className="mx-auto max-w-xl animate-fade-up px-4 py-20 text-center">
        <MessageCircle size={44} className="mx-auto text-gold" aria-hidden="true" />
        <h1 className="mt-5 text-3xl">{t('checkout.readyTitle')}</h1>
        <p className="mt-3 text-brown/80">{t('checkout.readyBody')}</p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary">
            {t('checkout.openWhatsapp')}
          </a>
          <button type="button" onClick={() => setWhatsappUrl(null)} className="btn-ghost">
            {t('checkout.backToEdit')}
          </button>
          <button type="button" onClick={handleSentAndClear} className="btn-ghost">
            {t('checkout.sentClear')}
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="animate-fade-up">
        <h1 className="text-4xl md:text-5xl">{t('checkout.title')}</h1>
        <div className="my-4 h-px w-12 bg-gold" />
        <p className="text-brown/80">{t('checkout.subtitle')}</p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 lg:col-span-2">
          <h2 className="text-2xl">{t('checkout.customerDetails')}</h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="fullName" label={t('checkout.fullName')} error={errorText('fullName')}>
              <input autoComplete="name" {...fieldProps('fullName')} />
            </Field>

            <Field
              id="phone"
              label={t('checkout.phone')}
              hint={t('checkout.phoneHint')}
              error={errorText('phone')}
            >
              <input type="tel" inputMode="tel" autoComplete="tel" dir="ltr" {...fieldProps('phone')} />
            </Field>
          </div>

          <Field id="deliveryArea" label={t('checkout.deliveryArea')} error={errorText('deliveryArea')}>
            <select {...fieldProps('deliveryArea')}>
              <option value="">{t('checkout.chooseArea')}</option>
              {siteConfig.deliveryAreas.map((a) => (
                <option key={a.id} value={a.id}>
                  {l(a.name)} — {a.fee === 0 ? t('checkout.free') : formatPrice(a.fee)}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="governorate" label={t('checkout.governorate')} error={errorText('governorate')}>
              <input autoComplete="address-level1" {...fieldProps('governorate')} />
            </Field>
            <Field id="city" label={t('checkout.city')} error={errorText('city')}>
              <input autoComplete="address-level2" {...fieldProps('city')} />
            </Field>
          </div>

          <Field
            id="address"
            label={t('checkout.address')}
            hint={t('checkout.addressHint')}
            error={errorText('address')}
          >
            <textarea rows={3} autoComplete="street-address" {...fieldProps('address')} />
          </Field>

          <Field id="notes" label={t('checkout.notes')} error={errorText('notes')}>
            <textarea rows={3} {...fieldProps('notes')} />
          </Field>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary inline-flex w-full items-center justify-center gap-2 disabled:opacity-50 sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {t('checkout.submit')}
          </button>
        </form>

        <OrderSummary items={items} subtotal={subtotal} deliveryFee={deliveryFee} total={total} />
      </div>
    </section>
  )
}
