import { useState } from 'react'
import { categories } from '../data'
import { products, off } from './store'
import { Grid } from './parts'

export default function Listing({ cat, setCat, ...card }) {
  const [q, setQ] = useState('')
  const [max, setMax] = useState('')
  const [sort, setSort] = useState('')
  const [saved, setSaved] = useState(false)
  const [deal, setDeal] = useState(0)
  const has = (k) => products.some((p) => p[k] !== undefined)
  const price = (p) => p.packs?.[0].price ?? p.price
  const list = products.filter((p) => (cat === 'all' || p.cat.id === cat)
    && `${p.name} ${p.notes}`.toLowerCase().includes(q.trim().toLowerCase())
    && (!deal || off(p) >= deal) && (!max || price(p) <= +max) && (!saved || card.wish.includes(p.id)))
  const by = { low: (a, b) => price(a) - price(b), high: (a, b) => price(b) - price(a), popular: (a, b) => (a.rank ?? 999) - (b.rank ?? 999), newest: (a, b) => (b.added || '').localeCompare(a.added || '') }[sort]
  if (by) list.sort(by)
  return (
    <section className="sh-wrap" id="explore" aria-label="Shop">
      <div className="sh-head">
        <h2>Shop incense sticks <small>{list.length} products</small></h2>
        <input type="search" placeholder="Search fragrance or note" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort: featured</option>
          {has('price') && <><option value="low">Price: low to high</option><option value="high">Price: high to low</option></>}
          {has('rank') && <option value="popular">Popularity</option>}
          {has('added') && <option value="newest">Newest</option>}
        </select>
      </div>
      <div className="sh-layout">
        <aside className="sh-side">
          <h4>Fragrance</h4>
          {[{ id: 'all', name: 'All' }, ...categories].map((c) => <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.name}</button>)}
          {has('price') && <><h4>Price</h4>
            {[['', 'Any price'], ['60', 'Up to ₹60'], ['80', 'Up to ₹80'], ['100', 'Up to ₹100']].map(([v, t]) => <button key={t} aria-pressed={max === v} onClick={() => setMax(v)}>{t}</button>)}
            <h4>Discount</h4>
            {[[0, 'Any'], [20, '20% or more']].map(([v, t]) => <button key={t} aria-pressed={deal === v} onClick={() => setDeal(v)}>{t}</button>)}</>}
          <h4>Saved</h4>
          <button aria-pressed={saved} onClick={() => setSaved(!saved)}>♡ Wishlist ({card.wish.length})</button>
        </aside>
        <div>
          <Grid items={list} {...card} />
          {!list.length && <p>No products match. Clear the search or choose All.</p>}
        </div>
      </div>
    </section>
  )
}
