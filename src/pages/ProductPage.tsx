import { useParams, Link } from 'react-router-dom'
import data from '../products.json'
import type { Product } from '../types'
import { useEffect, useState, useMemo } from 'react'
import { addToCart, loadCart, saveCart } from '../lib'
import Rating from '../components/Rating'
import { formatPrice } from '../utils'

export default function ProductPage() {
  const { id } = useParams()
  const [qty, setQty] = useState(1)
  const products = data as Product[]
  const product = products.find(p => p.id === id)

  useEffect(()=>{ document.title = (product?.title || 'Товар') }, [product])

  const related = useMemo(() => {
    if (!product) return []
    return products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  }, [product, products])

  if (!product) return <p>Товар не найден.</p>

  function handleAdd() {
    if (!product) return
    const items = addToCart(loadCart(), product.id, qty)
    saveCart(items)
    alert('Товар добавлен в корзину')
  }

  return (
    <section>
      <nav style={{marginBottom:8}}><Link to="/catalog">← Каталог</Link></nav>
      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', alignItems:'start'}}>
        <img className="img" src={product.image} alt={product.title} />
        <div className="card">
          <h2>{product.title}</h2>
          <div className="badge">{product.category}</div>
          <Rating value={4 + (Number(product.id)%2)} />
          <p>{product.description}</p>
          <p className="price">{formatPrice(product.price)}</p>
          <label>Количество:&nbsp;
            <input type="text" value={qty} onChange={e=>setQty(Math.max(1, Number(e.target.value) || 1))} style={{maxWidth:80}}/>
          </label>
          <div style={{display:'flex', gap:8, marginTop:8}}>
            <button className="btn" onClick={handleAdd}>В корзину</button>
            <Link className="btn" to="/cart">Открыть корзину</Link>
          </div>
        </div>
      </div>

      {related.length>0 && (
        <>
          <h3 style={{marginTop:18}}>Похожие товары</h3>
          <div className="grid" style={{marginTop:8}}>
            {related.map(p => (
              <article key={p.id} className="card">
                <img className="img" src={p.image} alt={p.title} loading="lazy" />
                <div className="badge">{p.category}</div>
                <h4 style={{margin:'6px 0'}}>{p.title}</h4>
                <div className="row">
                  <div className="price">{formatPrice(p.price)}</div>
                  <Link className="btn" to={`/product/${p.id}`}>Открыть</Link>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
