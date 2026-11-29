import { useTranslation } from 'react-i18next'
import InfoPage from '../components/InfoPage'
import { siteConfig } from '../config/site'
import { useLocalized } from '../hooks/useLocalized'
import { useFormatPrice } from '../hooks/useFormatPrice'

export default function Shipping() {
  const { t } = useTranslation()
  const l = useLocalized()
  const formatPrice = useFormatPrice()

  return (
    <InfoPage pageKey="shipping">
      <h2 className="text-2xl">{t('info.shipping.feesHeading')}</h2>
      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="border-b border-gold">
            <th className="py-2 text-start font-medium">{t('info.shipping.area')}</th>
            <th className="py-2 text-end font-medium">{t('info.shipping.fee')}</th>
          </tr>
        </thead>
        <tbody>
          {siteConfig.deliveryAreas.map((a) => (
            <tr key={a.id} className="border-b border-brown/15">
              <td className="py-3">{l(a.name)}</td>
              <td className="py-3 text-end">
                {a.fee === 0 ? t('checkout.free') : formatPrice(a.fee)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {siteConfig.minimumOrder > 0 && (
        <p className="mt-4 text-sm text-brown/80">
          {t('info.shipping.minOrder', { amount: formatPrice(siteConfig.minimumOrder) })}
        </p>
      )}
    </InfoPage>
  )
}
