import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { CartItem, Product } from '../types'
import productsData from '../products.json'
import { addToCart as addCart, removeFromCart as removeCart, setQty as setQtyCart, loadCart, saveCart, cartTotal } from '../lib'

type Store = {
  products: Product[]
  cart: CartItem[]
  addToCart: (id: string, qty?: number) => void
  removeFromCart: (id: string) => void
  setQty: (id: string, qty: number) => void
  totals: { subtotal: number; vat: number; shipping: number; discount: number; total: number }
  applyPromo: (code: string) => boolean
  promoCode: string | null
}

const Ctx = createContext<Store | null>(null)
const VAT_RATE = 0.2
const SHIPPING_FLAT = 299

const PROMOS: Record<string, number> = {
  'SALE10': 0.10,
  'FREESHIP': -SHIPPING_FLAT, // минус доставка
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(loadCart())
  const [promoCode, setPromoCode] = useState<string | null>(null)
  const products = productsData as Product[]

  useEffect(() => { saveCart(cart) }, [cart])

  function addToCart(id: string, qty = 1) { setCart(prev => addCart([...prev], id, qty)) }
  function removeFromCart(id: string) { setCart(prev => removeCart(prev, id)) }
  function setQty(id: string, qty: number) { setCart(prev => setQtyCart(prev, id, qty)) }

  const totals = useMemo(() => {
    const subtotal = cartTotal(cart, products)
    const vat = Math.round(subtotal * VAT_RATE)
    const shipping = cart.length ? SHIPPING_FLAT : 0
    let discount = 0
    if (promoCode && PROMOS[promoCode]) {
      const v = PROMOS[promoCode]
      discount = v < 0 ? v : Math.round(subtotal * v)
    }
    const total = Math.max(0, subtotal + vat + shipping + discount)
    return { subtotal, vat, shipping, discount, total }
  }, [cart, products, promoCode])

  function applyPromo(code: string) {
    const norm = code.trim().toUpperCase()
    if (!PROMOS[norm]) return false
    setPromoCode(norm); return true
  }

  return (
    <Ctx.Provider value={{ products, cart, addToCart, removeFromCart, setQty, totals, applyPromo, promoCode }}>
      {children}
    </Ctx.Provider>
  )
}

export const useStore = () => {
  const v = useContext(Ctx)
  if (!v) throw new Error('StoreContext is not provided')
  return v
}
