
import type { CartItem, Product } from './types'

const CART_KEY = 'cart-v1'
export function loadCart(): CartItem[] {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]') } catch { return [] }
}
export function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}
export function addToCart(items: CartItem[], id: string, qty=1): CartItem[] {
  const i = items.find(x => x.id === id)
  if (i) i.qty += qty
  else items.push({ id, qty })
  return [...items]
}
export function removeFromCart(items: CartItem[], id: string): CartItem[] {
  return items.filter(x => x.id !== id)
}
export function setQty(items: CartItem[], id: string, qty: number): CartItem[] {
  return items.map(x => x.id === id ? { ...x, qty } : x)
}
export function cartTotal(items: CartItem[], products: Product[]) {
  return items.reduce((sum, it) => {
    const p = products.find(p => p.id === it.id)
    return sum + (p ? p.price * it.qty : 0)
  }, 0)
}
