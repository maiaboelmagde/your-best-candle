import { useTranslation } from 'react-i18next'

export function useFormatPrice() {
  const { t } = useTranslation()
  return (amount: number) =>
    `${amount.toLocaleString('en-US')} ${t('common.currency')}`
}
