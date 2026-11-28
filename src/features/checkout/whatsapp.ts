import type { CartItem } from '../../types'
import { siteConfig } from '../../config/site'
import { getProductBySlug } from '../../services/productService'
import type { CheckoutFormValues } from './checkoutSchema'
import { calculateTotals, normalizePhone } from './checkoutUtils'

const money = (n: number) => `${n.toLocaleString('en-US')} ج.م`

export function buildOrderMessage(
  values: CheckoutFormValues,
  items: CartItem[],
  subtotal: number,
): string {
  const { area, deliveryFee, total } = calculateTotals(subtotal, values.deliveryArea)
  const lines: string[] = []

  lines.push(`*طلب جديد - ${siteConfig.brandName}*`, '')
  lines.push('*بيانات العميل*')
  lines.push(`الاسم: ${values.fullName}`)
  lines.push(`الهاتف: ${normalizePhone(values.phone)}`)
  lines.push(`منطقة التوصيل: ${area?.name.ar ?? ''}`)
  lines.push(`المحافظة: ${values.governorate}`)
  lines.push(`المدينة / المنطقة: ${values.city}`)
  lines.push(`العنوان: ${values.address}`)
  if (values.notes) lines.push(`ملاحظات: ${values.notes}`)

  lines.push('', '*المنتجات*')
  items.forEach((item, index) => {
    const product = getProductBySlug(item.slug)
    const color = product?.colors.find((c) => c.id === item.colorId)
    const scent = product?.scents.find((s) => s.id === item.scentId)
    const options = [
      color && `اللون: ${color.name.ar}`,
      scent && `الرائحة: ${scent.name.ar}`,
      item.customName && `الاسم المطلوب: ${item.customName}`,
      item.customNotes && `تعليمات التخصيص: ${item.customNotes}`,
    ].filter(Boolean)

    lines.push(`${index + 1}) ${item.name.ar}`)
    if (options.length > 0) lines.push(`   ${options.join(' | ')}`)
    lines.push(`   ${item.quantity} × ${money(item.unitPrice)} = ${money(item.quantity * item.unitPrice)}`)
  })

  lines.push('', `*المجموع الفرعي:* ${money(subtotal)}`)
  lines.push(`*التوصيل${area ? ` (${area.name.ar})` : ''}:* ${deliveryFee ? money(deliveryFee) : 'مجاني'}`)
  lines.push(`*الإجمالي:* ${money(total ?? subtotal)}`)
  lines.push('', 'هذه رسالة طلب من الموقع، والطلب غير مؤكد حتى يتم الرد عليه.')

  return lines.join('\n')
}

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
