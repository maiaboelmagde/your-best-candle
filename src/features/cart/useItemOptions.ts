import { useTranslation } from 'react-i18next'
import type { CartItem } from '../../types'
import { getProductBySlug } from '../../services/productService'
import { useLocalized } from '../../hooks/useLocalized'

export function useItemOptions() {
  const { t } = useTranslation()
  const l = useLocalized()

  return (item: CartItem) => {
    const product = getProductBySlug(item.slug)
    const color = product?.colors.find((c) => c.id === item.colorId)
    const scent = product?.scents.find((s) => s.id === item.scentId)

    return [
      color && { label: t('cart.color'), value: l(color.name) },
      scent && { label: t('cart.scent'), value: l(scent.name) },
      item.customName && { label: t('cart.customName'), value: item.customName },
      item.customNotes && { label: t('cart.notes'), value: item.customNotes },
    ].filter(Boolean) as { label: string; value: string }[]
  }
}
