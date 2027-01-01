import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { getLenis, prefersReducedMotion, scrollToId } from '../lib/scroll'
import { categories } from './data'
import { useStored, lines, products, variant, maxQty } from './shop/store'
import Listing from './shop/Listing'
import Product from './shop/Product'
import Order from './shop/Order'
import './gallery.css'
import './hero.css'
import './shop/shop.css'

const bits = (n) => Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i }} />)

// hero markup and entrance animation are unchanged
function Hero({ choose }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.gl-head > *', { y: 24, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.gl-cat', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.3, stagger: 0.14, ease: 'power4.inOut', clearProps: 'clipPath' })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={root} style={{ '--c': categories[0].color, '--t': categories[0].tint }}>
      <section className="gl-hero">
      <header className="gl-head">
        <h1>Our fragrance collection</h1>
        <p className="lead">Four fragrances, sixteen expressions. Choose a fragrance to explore.</p>
      </header>

      <div className="gl-cats">
        {categories.map((c) => (
          <button key={c.id} className={`gl-cat gl-${c.id}`} style={{ '--c': c.color, '--t': c.tint }} onClick={() => choose(c.id)}>
            <span className="gl-visual" aria-hidden="true">
              <span className="gl-bits">{bits(6)}</span>
              <img src={c.items[1].img} alt="" />
              <img src={c.items[0].img} alt="" />
            </span>
            <strong>{c.name}</strong>
            <span>{c.line}</span>
          </button>
        ))}
      </div>
      </section>
    </div>
  )
}

export default function Gallery() {
  const [cart, setCart] = useStored('arya-cart', {})
  const [wish, setWish] = useStored('arya-wishlist', [])
  const [cat, setCat] = useState(() => new URLSearchParams(window.location.search).get('f') || 'all')
  const { pathname } = useLocation()
  const go = useNavigate()
  const count = lines(cart).reduce((n, i) => n + i.qty, 0)

  useEffect(() => { getLenis()?.scrollTo(0, { immediate: true }); window.scrollTo(0, 0) }, [pathname])

  useEffect(() => {
    if (!window.location.search.includes('f=')) return
    const t = setTimeout(() => scrollToId('explore'), 500)
    return () => clearTimeout(t)
  }, [])

  const setQty = (key, n) => setCart((all) => {
    const [id, pack] = key.split('|')
    const p = products.find((x) => x.id === id)
    const next = { ...all, [key]: Math.min(n, p ? maxQty(variant(p, pack)) : 99) }
    if (n < 1) delete next[key]
    return next
  })
  const add = (p, pack, qty = 1) => { const key = pack ? `${p.id}|${pack}` : p.id; setQty(key, (cart[key] || 0) + qty) }
  const toggle = (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))
  const card = { wish, toggle, add }
  const order = { ...card, cart, setQty, clear: () => { setCart({}); go('/') } }

  return (
    <div className="gl" id="collection">
      <Routes>
        <Route path="/product/:id" element={<Product key={pathname} {...card} />} />
        <Route path="/cart" element={<Order {...order} />} />
        <Route path="/checkout" element={<Order {...order} checkout />} />
        <Route path="*" element={<><Hero choose={(id) => { setCat(id); scrollToId('explore') }} /><Listing cat={cat} setCat={setCat} {...card} /></>} />
      </Routes>
      {count > 0 && pathname !== '/cart' && pathname !== '/checkout' && <Link className="sh-cart" key={count} to="/cart">Cart ({count})</Link>}
    </div>
  )
}
