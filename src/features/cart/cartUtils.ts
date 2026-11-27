import type { CartItem, Product } from '../../types'

export const MIN_QTY = 1
export const MAX_QTY = 10

export const clampQty = (n: number) =>
  Math.min(MAX_QTY, Math.max(MIN_QTY, Math.floor(n) || MIN_QTY))

export interface AddItemInput {
  product: Product
  quantity: number
  colorId?: string
  scentId?: string
  customName?: string
  customNotes?: string
}

// Same product + same options = same line. Any difference = a separate line.
export const makeCartKey = (i: {
  productId: string
  colorId?: string
  scentId?: string
  customName?: string
  customNotes?: string
}) =>
  JSON.stringify([
    i.productId,
    i.colorId ?? '',
    i.scentId ?? '',
    i.customName?.trim() ?? '',
    i.customNotes?.trim() ?? '',
  ])

export function createCartItem(input: AddItemInput): CartItem {
  const { product, quantity, colorId, scentId, customName, customNotes } = input
  const options = {
    productId: product.id,
    colorId: colorId || undefined,
    scentId: scentId || undefined,
    customName: customName?.trim() || undefined,
    customNotes: customNotes?.trim() || undefined,
  }
  return {
    key: makeCartKey(options),
    slug: product.slug,
    name: product.name,
    image: product.images[0],
    unitPrice: product.price,
    quantity: clampQty(quantity),
    ...options,
  }
}

export type CartAction =
  | { type: 'add'; item: CartItem }
  | { type: 'setQuantity'; key: string; quantity: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' }

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const exists = state.some((i) => i.key === action.item.key)
      if (!exists) return [...state, action.item]
      return state.map((i) =>
        i.key === action.item.key
          ? { ...i, quantity: clampQty(i.quantity + action.item.quantity) }
          : i,
      )
    }
    case 'setQuantity':
      return state.map((i) =>
        i.key === action.key ? { ...i, quantity: clampQty(action.quantity) } : i,
      )
    case 'remove':
      return state.filter((i) => i.key !== action.key)
    case 'clear':
      return []
  }
}

export const getSubtotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)

export const getItemCount = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.quantity, 0)

// localStorage content can be old, edited, or corrupted: never trust it blindly.
// Drops lines whose product no longer exists and refreshes prices from current data.
export function sanitizeCart(raw: unknown, products: Product[]): CartItem[] {
  if (!Array.isArray(raw)) return []
  const result: CartItem[] = []
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    const item = entry as CartItem
    const product = products.find((p) => p.id === item.productId)
    if (!product || typeof item.key !== 'string') continue
    result.push({
      ...item,
      unitPrice: product.price,
      quantity: clampQty(Number(item.quantity)),
    })
  }
  return result
}
