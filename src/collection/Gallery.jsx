import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion, scrollToId } from '../lib/scroll'
import { categories, allProducts } from './data'
import SelectionPanel, { Stepper } from './SelectionPanel'
import './gallery.css'
import './hero.css'

gsap.registerPlugin(ScrollTrigger)
const KEY = 'arya-selection'
const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {} } catch { return {} } }

const tilt = (e) => {
  if (e.pointerType !== 'mouse' || prefersReducedMotion()) return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`)
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 22}deg`)
}
const level = (e) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry') }
const bits = (n) => Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i }} />)
export default function Gallery() {
  const root = useRef(null)
  const fab = useRef(null)
  const [filter, setFilter] = useState('rose')
  const [picked, setPicked] = useState(load)
  const [open, setOpen] = useState(false)
  const cat = categories.find((c) => c.id === filter)
  const items = allProducts.filter((p) => picked[p.id]).map((p) => ({ ...p, qty: picked[p.id] }))

  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(picked)) } catch { /* storage blocked */ } }, [picked])

  useEffect(() => {
    if (items.length && !prefersReducedMotion()) gsap.fromTo(fab.current, { scale: 1.25, rotate: -8 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'elastic.out(1, .4)' })
  }, [items.length])

  // hero entrance, as on the original page
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.gl-head > *', { y: 24, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.gl-cat', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.3, stagger: 0.14, ease: 'power4.inOut', clearProps: 'clipPath' })
    }, root)
    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.gl-line', { opacity: 0, y: 16, duration: 0.7, scrollTrigger: { trigger: '.gl-line', start: 'top 92%' } })
      gsap.utils.toArray('.gl-item').forEach((el, n) => {
        gsap.from(el, { opacity: 0, y: 48, rotationX: 8, transformPerspective: 1200, duration: 1, delay: (n % 4) * 0.08, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 90%' } })
        gsap.fromTo(el.querySelector('.gl-swing'), { rotationY: -10 }, { rotationY: 10, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 } })
      })
    }, root)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [filter])

  const setQty = (id, n) => setPicked((all) => {
    const next = { ...all, [id]: Math.min(n, 99) }
    if (n < 1) delete next[id]
    return next
  })

  // cards turn away before the next fragrance arrives
  const change = (id) => {
    const cards = root.current.querySelectorAll('.gl-item')
    gsap.killTweensOf(cards)
    if (prefersReducedMotion()) return setFilter(id)
    if (id === filter) return gsap.to(cards, { opacity: 1, y: 0, duration: 0.3 })
    gsap.to(cards, { opacity: 0, y: -24, duration: 0.3, stagger: 0.04, ease: 'power2.in', onComplete: () => setFilter(id) })
  }
  const choose = (id) => { change(id); scrollToId('explore') }

  // a copy of the packet arcs into the selection button
  const add = (e, id) => {
    const img = e.currentTarget.closest('.gl-item').querySelector('.gl-box img')
    setQty(id, 1)
    if (prefersReducedMotion()) return
    const from = img.getBoundingClientRect()
    const to = fab.current.getBoundingClientRect()
    const copy = img.cloneNode()
    copy.className = 'gl-fly'
    Object.assign(copy.style, { left: `${from.left}px`, top: `${from.top}px`, height: `${from.height}px`, width: `${from.width}px`, transform: 'none' })
    root.current.appendChild(copy)
    gsap.to(copy, { x: to.left + to.width / 2 - from.left - from.width / 2, duration: 0.9, ease: 'power1.in' })
    gsap.to(copy, { y: to.top + to.height / 2 - from.top - from.height / 2, scale: 0.1, duration: 0.9, ease: 'power2.in', onComplete: () => copy.remove() })
  }

  return (
    <div className="gl" id="collection" ref={root} style={{ '--c': cat.color, '--t': cat.tint }}>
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

      <div id="explore" />
      <div className="gl-filter" role="group" aria-label="Choose a fragrance">
        {categories.map((c) => (
          <button key={c.id} style={{ '--c': c.color }} aria-pressed={filter === c.id} onClick={() => change(c.id)}>{c.name}</button>
        ))}
      </div>

      <section className={`gl-scene gl-${cat.id}`} key={filter} aria-label={`${cat.name} fragrances`}>
        <p className="gl-line">{cat.line}</p>
        <div className="gl-grid">
          {cat.items.map((p) => (
            <article key={p.id} className={`gl-item ${picked[p.id] ? 'is-picked' : ''}`}>
              <div className="gl-stage" onPointerMove={tilt} onPointerLeave={level}>
                <div className="gl-tilt"><div className="gl-swing"><div className="gl-spin"><div className="gl-box">
                  <img src={p.img} alt={`${p.name} incense stick packet`} />
                  <img className="gl-back" src={p.img} alt="" />
                  <span className="gl-left" /><span className="gl-right" /><span className="gl-top" />
                </div></div></div></div>
              </div>
              <h3>{p.name}</h3>
              <p>{p.about}</p>
              <dl>
                <dt>Character</dt><dd>{p.notes}</dd>
                <dt>When to light it</dt><dd>{p.use}</dd>
              </dl>
              {picked[p.id] ? (
                <div className="gl-actions">
                  <Stepper name={p.name} qty={picked[p.id]} setQty={(n) => setQty(p.id, n)} />
                  <button className="gl-link" onClick={() => setQty(p.id, 0)}>Remove</button>
                </div>
              ) : <button className="gl-main" onClick={(e) => add(e, p.id)}>Add to selection</button>}
            </article>
          ))}
        </div>
      </section>

      <button ref={fab} style={{ visibility: items.length ? 'visible' : 'hidden' }} className="gl-fab" onClick={() => setOpen(true)} aria-label={`Open your selection, ${items.length} products`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Zm4 0a3 3 0 0 1 6 0" /></svg>
        <b>{items.length}</b>
      </button>
      <SelectionPanel open={open} onClose={() => setOpen(false)} items={items} setQty={setQty} clear={() => setPicked({})} />
    </div>
  )
}
