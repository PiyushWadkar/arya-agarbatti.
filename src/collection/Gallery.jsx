import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion, scrollToId } from '../lib/scroll'
import { categories } from './data'
import { products } from '../data/products'
import './gallery.css'

gsap.registerPlugin(ScrollTrigger)

// Four packet reveals, rotated so neighbouring products never enter the same way.
const reveals = [
  [{ clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(150% at 50% 100%)' }],
  [{ clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)' }],
  [{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)', x: -50 }, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', x: 0 }],
  [{ clipPath: 'inset(50% 0 50% 0)', scale: 1.18 }, { clipPath: 'inset(0% 0 0% 0)', scale: 1 }],
]
const bits = (n) => Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i }} />)

export default function Gallery() {
  const root = useRef(null)
  const [filter, setFilter] = useState('rose')
  const shown = categories.filter((c) => c.id === filter)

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
      gsap.from('.gl-list', { opacity: 0, y: 30, duration: 0.6 })
      gsap.utils.toArray('.gl-item').forEach((item, n) => {
        const q = gsap.utils.selector(item)
        const [from, to] = reveals[n % reveals.length]
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 88%' } })
          .fromTo(q('.gl-pack'), from, { ...to, duration: 1.4, ease: 'power3.inOut', clearProps: 'clipPath' })
          .from(q('.gl-box'), { rotationY: n % 2 ? 70 : -70, y: 70, z: -200, duration: 1.8, ease: 'expo.out' }, 0)
          .from(q('.gl-rings'), { scale: 0.3, opacity: 0, duration: 1, ease: 'power2.out' }, 0.2)
          .from(q('.gl-info > *'), { x: n % 2 ? -50 : 50, opacity: 0, stagger: 0.09, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.35)
        const scrub = { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 1 }
        gsap.fromTo(q('.gl-swing'), { rotationY: n % 2 ? 24 : -24, y: 20 }, { rotationY: n % 2 ? -24 : 24, y: -30, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo(q('.gl-bits'), { y: 90 }, { y: -90, ease: 'none', scrollTrigger: scrub })
      })
    }, root)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [filter])

  const choose = (id) => { setFilter(id); scrollToId('explore') }

  return (
    <div className="gl" id="collection" ref={root}>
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
      <div className="gl-filter" role="group" aria-label="Filter by fragrance">
        {categories.map((c) => (
          <button key={c.id} aria-pressed={filter === c.id} onClick={() => choose(c.id)}>{c.name}</button>
        ))}
      </div>

      <div className="gl-list" key={filter}>
        {shown.flatMap((c) => c.items.map((p) => (
          <article key={p.name} className={`gl-item gl-${c.id}`} style={{ '--c': c.color, '--t': c.tint }}>
            <div className="gl-stage">
              <div className="gl-rings" aria-hidden="true"><span /><span /><span /></div>
              <div className="gl-bits" aria-hidden="true">{bits(8)}</div>
              <div className="gl-pack">
                <div className="gl-swing">
                  <div className="gl-box">
                    <img src={p.img} alt={`${p.name} agarbatti packet`} />
                    <img className="gl-back" src={p.img} alt="" />
                    <span className="gl-left" /><span className="gl-right" /><span className="gl-top" />
                  </div>
                </div>
              </div>
            </div>
            <div className="gl-info">
              <span className="gl-tag">{c.name} collection</span>
              <h3>{p.name}</h3>
              <p>{p.about}</p>
              <dl>
                {Object.entries(products.find((x) => x.id === c.id).notes).map(([k, v]) => <div key={k}><dt>{k} notes</dt><dd>{v}</dd></div>)}
              </dl>
              <a className="btn btn-gold" href="#contact">Enquire about {p.name}</a>
            </div>
          </article>
        )))}
      </div>
    </div>
  )
}
