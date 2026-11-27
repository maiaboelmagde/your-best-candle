import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import type { CartItem } from '../../types'
import { getProducts } from '../../services/productService'
import { CartContext, type CartContextValue } from './cartContext'
import {
  cartReducer,
  createCartItem,
  getItemCount,
  getSubtotal,
  sanitizeCart,
} from './cartUtils'

const STORAGE_KEY = 'ybc-cart'

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? sanitizeCart(JSON.parse(raw), getProducts()) : []
  } catch {
    return []
  }
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage can be unavailable (private mode, quota): the cart still works in memory
    }
  }, [items])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: getItemCount(items),
      subtotal: getSubtotal(items),
      addItem: (input) => dispatch({ type: 'add', item: createCartItem(input) }),
      updateQuantity: (key, quantity) => dispatch({ type: 'setQuantity', key, quantity }),
      removeItem: (key) => dispatch({ type: 'remove', key }),
      clearCart: () => dispatch({ type: 'clear' }),
    }),
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
