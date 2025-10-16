import { useState } from 'react'
import { useStore } from '../store/StoreContext'

function genOrderId() {
  return 'ORD-' + Math.random().toString(36).slice(2, 8).toUpperCase()
}

export default function Checkout() {
  const { totals, cart } = useStore()
  const [done, setDone] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', phone: '', address: '' })

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    
    const nameOk = /^[A-Za-zА-Яа-яЁё\s'-]{2,}$/.test(form.name.trim())

    
    
    const phoneOk = /^\+?\d[\d\s()\ -]{9,}$/.test(form.phone.trim())
    

    if (!nameOk) return alert('Введите корректное имя')
    if (!phoneOk) return alert('Введите корректный телефон')
    if (form.address.trim().length < 8) return alert('Введите адрес')

    const id = genOrderId()
    setOrderId(id)
    localStorage.setItem(
      'last-order',
      JSON.stringify({
        id,
        items: cart,
        total: totals.total,
        at: Date.now(),
        form
      })
    )
    setDone(true)
  }

  if (done) {
    return (
      <p>
        Спасибо! Заказ <strong>{orderId}</strong> создан. Мы свяжемся с вами.
      </p>
    )
  }

  return (
    <section>
      <h2>Оформление заказа</h2>
      <form onSubmit={onSubmit} className="card" style={{ maxWidth: 600 }}>
        <label>
          Имя
          <br />
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label style={{ marginTop: 8 }}>
          Телефон
          <br />
          <input
            name="phone"
            value={form.phone}
            onChange={onChange}
            required
            placeholder="+7 (___) ___-__-__"
          />
        </label>
        <label style={{ marginTop: 8 }}>
          Адрес
          <br />
          <input
            name="address"
            value={form.address}
            onChange={onChange}
            required
          />
        </label>
        <button className="btn" type="submit" style={{ marginTop: 10 }}>
          Подтвердить
        </button>
      </form>
      <p style={{ color: 'var(--muted)' }}>
        Сумма к оплате:{' '}
        <strong>
          {new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: 'RUB',
            maximumFractionDigits: 0
          }).format(totals.total)}
        </strong>
      </p>
    </section>
  )
}
