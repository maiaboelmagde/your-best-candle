import { createContext, useContext } from 'react'
import type { CartItem } from '../../types'
import type { AddItemInput } from './cartUtils'

export interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  addItem: (input: AddItemInput) => void
  updateQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)


export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}