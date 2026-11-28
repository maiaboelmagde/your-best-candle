import { siteConfig } from '../../config/site'

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'

// Accepts: 01012345678, +201012345678, 00201012345678, spaces/dashes, Arabic digits
export function normalizePhone(input: string): string {
  let s = input.replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
  s = s.replace(/[\s\-().]/g, '')
  if (s.startsWith('+20')) s = '0' + s.slice(3)
  else if (s.startsWith('0020')) s = '0' + s.slice(4)
  else if (/^20\d{10}$/.test(s)) s = '0' + s.slice(2)
  return s
}

// Egyptian mobile prefixes: 010, 011, 012, 015
export const isValidEgyptianMobile = (input: string) =>
  /^01[0125]\d{8}$/.test(normalizePhone(input))

export const getDeliveryArea = (id: string) =>
  siteConfig.deliveryAreas.find((a) => a.id === id)

export function calculateTotals(subtotal: number, areaId: string) {
  const area = getDeliveryArea(areaId)
  const deliveryFee = area ? area.fee : null // null = area not chosen yet
  const total = deliveryFee === null ? null : subtotal + deliveryFee
  return { area, deliveryFee, total }
}
