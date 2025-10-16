import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Product } from '../types'
import data from '../products.json'
import Pagination from '../components/Pagination'
import Rating from '../components/Rating'
import { formatPrice, parseIntSafe } from '../utils'

const PAGE_SIZE_DEFAULT = 8

export default function Catalog() {
  const [params, setParams] = useSearchParams()

  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''
  const sort = params.get('sort') ?? 'popular'
  const min = parseIntSafe(params.get('min') ?? '')
  const max = parseIntSafe(params.get('max') ?? '')
  const page = Math.max(1, parseIntSafe(params.get('page') ?? '1', 1))
  const pageSize = Math.max(4, parseIntSafe(params.get('ps') ?? String(PAGE_SIZE_DEFAULT), PAGE_SIZE_DEFAULT))

  const categories = useMemo(
    () => Array.from(new Set((data as Product[]).map(p => p.category))),
    []
  )

  const products = useMemo(() => {
    let arr = (data as Product[]).filter(p => {
      const byQ = q ? p.title.toLowerCase().includes(q.toLowerCase()) : true
      const byCat = cat ? p.category === cat : true
      const byMin = params.get('min') ? p.price >= min : true
      const byMax = params.get('max') ? p.price <= max : true
      return byQ && byCat && byMin && byMax
    })
    switch (sort) {
      case 'price_asc':
        arr = arr.slice().sort((a, b) => a.price - b.price); break
      case 'price_desc':
        arr = arr.slice().sort((a, b) => b.price - a.price); break
      default: 
        arr = arr.slice().sort((a, b) => b.stock - a.stock); break
    }
    return arr
  }, [q, cat, min, max, sort, params])

  const pages = Math.max(1, Math.ceil(products.length / pageSize))
  const paged = products.slice((page - 1) * pageSize, page * pageSize)

  function update(newFields: Record<string, string | number | ''>) {
    const copy = new URLSearchParams(params)
    Object.entries(newFields).forEach(([k, v]) => {
      if (v === '' || v === 0) copy.delete(k)
      else copy.set(k, String(v))
    })
    
    if (
      newFields.q !== undefined ||
      newFields.cat !== undefined ||
      newFields.min !== undefined ||
      newFields.max !== undefined ||
      newFields.ps !== undefined
    ) {
      copy.delete('page')
    }
    setParams(copy, { replace: true })
  }

  useEffect(() => { document.title = 'Каталог' }, [])

  return (
    <section>
      <h2>Каталог</h2>

      <div className="searchbar">
        <input
          type="text"
          placeholder="Поиск по названию…"
          value={q}
          onChange={e => update({ q: e.target.value })}
        />
        <select value={cat} onChange={e => update({ cat: e.target.value })}>
          <option value="">Все категории</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Цена от"
          value={params.get('min') ?? ''}
          onChange={e => update({ min: e.target.value })}
          style={{ maxWidth: 120 }}
        />
        <input
          type="text"
          placeholder="Цена до"
          value={params.get('max') ?? ''}
          onChange={e => update({ max: e.target.value })}
          style={{ maxWidth: 120 }}
        />
        <select
          value={sort}
          onChange={e => update({ sort: e.target.value })}
          style={{ maxWidth: 180 }}
        >
          <option value="popular">По популярности</option>
          <option value="price_asc">Сначала дешевле</option>
          <option value="price_desc">Сначала дороже</option>
        </select>
        {/* Сколько товаров на странице */}
        <select
          value={pageSize}
          onChange={e => update({ ps: Number(e.target.value), page: 1 })}
          style={{ maxWidth: 150 }}
        >
          <option value={8}>8 на странице</option>
          <option value={12}>12 на странице</option>
          <option value={16}>16 на странице</option>
        </select>
      </div>

      {/* Счётчик результатов */}
      <p className="badge" style={{ margin: '6px 0 8px' }}>
        Найдено: {products.length} • Стр. {page} из {pages}
      </p>

      <div className="grid">
        {paged.map(p => (
          <article key={p.id} className="card">
            <img className="img" src={p.image} alt={p.title} loading="lazy" />
            <div className="badge">{p.badge ? p.badge : p.category}</div>
            <h3 style={{ margin: '6px 0' }}>{p.title}</h3>
            <Rating value={4 + (Number(p.id) % 2)} />
            <div className="row">
              <div className="price">
                {p.oldPrice ? (
                  <span
                    style={{
                      opacity: 0.7,
                      textDecoration: 'line-through',
                      marginRight: 8
                    }}
                  >
                    {formatPrice(p.oldPrice)}
                  </span>
                ) : null}
                {formatPrice(p.price)}
              </div>
              <Link className="btn" to={`/product/${p.id}`}>Купить</Link>
            </div>
          </article>
        ))}
      </div>

      <Pagination page={page} pages={pages} onPage={(n) => update({ page: n })} />
    </section>
  )
}
