import { useMemo, useState } from 'react'
import type { Product } from '../types'
import products from '../products.json'
import { useStore } from '../store/StoreContext'
import { Link } from 'react-router-dom'
import { formatPrice } from '../utils'

export default function Cart() {
  const { cart, setQty, removeFromCart, totals, applyPromo, promoCode } = useStore()
  const [code, setCode] = useState('')

  const rows = useMemo(() => {
    return cart.map(it => {
      const p = (products as Product[]).find(x => x.id === it.id)!
      return { ...it, product: p }
    })
  }, [cart])

  if (!cart.length) return <p>Корзина пуста. <Link to="/catalog">Перейти в каталог</Link></p>

  return (
    <section>
      <h2>Корзина</h2>
      <table className="table">
        <thead>
          <tr><th>Товар</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th></th></tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.product.title}</td>
              <td>{formatPrice(r.product.price)}</td>
              <td>
                <input type="text" value={r.qty} onChange={e=>setQty(r.id, Math.max(1, Number(e.target.value)||1))} style={{maxWidth:60}}/>
              </td>
              <td>{formatPrice(r.product.price * r.qty)}</td>
              <td><button className="btn" onClick={()=>removeFromCart(r.id)}>Удалить</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="card" style={{maxWidth:520, marginTop:12}}>
        <div className="row"><div>Промокод</div></div>
        <div className="row" style={{marginTop:6}}>
          <input type="text" value={code} onChange={e=>setCode(e.target.value)} placeholder="SALE10 или FREESHIP" />
          <button className="btn" onClick={()=>{
            if (!applyPromo(code)) alert('Промокод не найден')
          }}>Применить</button>
        </div>
        {promoCode && <div className="badge" style={{marginTop:8}}>Применён: {promoCode}</div>}
      </div>

      <div className="card" style={{maxWidth:520, marginTop:12}}>
        <div className="row"><div>Подытог</div><strong>{formatPrice(totals.subtotal)}</strong></div>
        <div className="row"><div>НДС (20%)</div><strong>{formatPrice(totals.vat)}</strong></div>
        <div className="row"><div>Доставка</div><strong>{formatPrice(totals.shipping)}</strong></div>
        <div className="row"><div>Скидка</div><strong>{totals.discount<0?'-':''}{formatPrice(Math.abs(totals.discount))}</strong></div>
        <div className="row" style={{marginTop:6, fontSize:18}}>
          <div>Итого к оплате</div><div className="price">{formatPrice(totals.total)}</div>
        </div>
        <div style={{marginTop:8}}>
          <Link className="btn" to="/checkout">Оформить заказ</Link>
        </div>
      </div>
    </section>
  )
}
