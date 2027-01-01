import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { money, off, maxQty, stockText } from './store'

export const Price = ({ v }) => v.price > 0 && (
  <p className="sh-price"><b>{money(v.price)}</b>{off(v) > 0 && <><s>{money(v.mrp)}</s><span>{off(v)}% off</span></>}</p>
)

export const Heart = ({ p, wish, toggle }) => (
  <button className="sh-heart" aria-pressed={wish.includes(p.id)} aria-label={`Wishlist ${p.name}`} onClick={() => toggle(p.id)}>{wish.includes(p.id) ? '♥' : '♡'}</button>
)

export function Card({ p, wish, toggle, add }) {
  const v = p.packs ? { ...p, ...p.packs[0] } : p
  const go = useNavigate()
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1200)
    return () => clearTimeout(t)
  }, [added])

  // the clicked packet glides into its place on the product page
  const open = (e) => {
    if (!document.startViewTransition || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
      || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    const big = document.querySelector('.sh-big img')
    if (big) big.style.viewTransitionName = 'none'
    e.currentTarget.querySelector('img').style.viewTransitionName = 'product'
    document.startViewTransition(() => flushSync(() => go(`/product/${p.id}`)))
  }
  return (
    <article className="sh-card" style={{ '--c': p.cat.color, '--t': p.cat.tint }}>
      <Heart p={p} wish={wish} toggle={toggle} />
      {off(v) > 0 && <span className="sh-badge">{off(v)}% off</span>}
      <Link to={`/product/${p.id}`} onClick={open}>
        <span className="sh-pic"><img src={p.img} alt={`${p.name} packet`} loading="lazy" /></span>
        <h3>{p.name}</h3>
      </Link>
      <p className="sh-notes">{p.notes}</p>
      <Price v={v} />
      {v.stock !== undefined && <small className={`sh-stock ${maxQty(v) <= 10 ? 'is-low' : ''}`}>{stockText(v)}</small>}
      <button className={`sh-btn ${added ? 'is-added' : ''}`} disabled={!maxQty(v)} onClick={() => { add(p, v.packs?.[0].label); setAdded(true) }}>{!maxQty(v) ? 'Out of stock' : added ? 'Added ✓' : 'Add to cart'}</button>
    </article>
  )
}

// four-column product grid; each card rises in, left to right, when it scrolls into view
export function Grid({ items, ...card }) {
  const ref = useRef(null)
  const ids = items.map((p) => p.id).join()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      io.unobserve(e.target)
      e.target.animate([{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }],
        { duration: 600, delay: (i % 4) * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })
    }), { threshold: 0.15 })
    ref.current.querySelectorAll('.sh-card').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return <div className="sh-grid" ref={ref}>{items.map((p) => <Card key={p.id} p={p} {...card} />)}</div>
}
