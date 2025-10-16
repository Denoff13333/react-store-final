
export type Product = {
  id: string
  title: string
  price: number
  image: string
  category: string
  stock: number
  description?: string
  badge?: 'SALE' | 'NEW'
  oldPrice?: number
}

export type CartItem = { id: string; qty: number }
