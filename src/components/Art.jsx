import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { products } from '../data/products'
import { scrollToY } from '../lib/scroll'
import Box3D from './Box3D'

gsap.registerPlugin(ScrollTrigger)
const N = products.length

const Mandala = () => (
  <svg className="art-mandala" viewBox="-200 -200 400 400" aria-hidden="true">
    <circle r="190" /><circle r="150" /><circle r="62" />
    {Array.from({ length: 16 }).map((_, i) => (
      <ellipse key={i} cx="0" cy="-106" rx="19" ry="42" transform={`rotate(${i * 22.5})`} />
    ))}
    {Array.from({ length: 32 }).map((_, i) => (
      <line key={i} x1="0" y1="-190" x2="0" y2="-176" transform={`rotate(${i * 11.25})`} />
    ))}
  </svg>
)

export default function Art() {
  const root = useRef(null)
  const inner = useRef(null)
  const trig = useRef(null)
  const [active, setActive] = useState(0)
  const last = useRef(0)
  const p = products[active]

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: `+=${N * 85}%`, pin: true, scrub: 0.8,
          onUpdate: (self) => {
            const i = Math.min(N - 1, Math.floor(self.progress * N))
            if (i !== last.current) { last.current = i; setActive(i) }
          },
        },
      })
      trig.current = tl.scrollTrigger
      // one full turn per fragrance, so the colour swaps while the front faces you
      tl.fromTo(inner.current, { rotationY: -18 }, { rotationY: 360 * N - 18, ease: 'none', duration: 1 }, 0)
      tl.to('.art-mandala', { rotation: 180, ease: 'none', duration: 1 }, 0)
      tl.to('.art-halo', { yPercent: -12, ease: 'none', duration: 1 }, 0)
    }, root)
    return () => ctx.revert()
  }, [])

  const jump = (i) => {
    const st = trig.current
    if (!st) return
    scrollToY(st.start + ((i + 0.5) / N) * (st.end - st.start))
  }

  return (
    <section className="art" id="fragrance" ref={root} style={{ '--tint': p.tint, '--c': p.color }}>
      <div className="art-halo" />
      <div className="wrap art-grid">
        <div className="art-text">
          <h2 className="h2">The art of fragrance</h2>
          <p className="lead">
            Every scent is built in layers. The first impression fades into the heart, and the base is what
            the room remembers after the stick has gone out.
          </p>

          <div className="art-fragrance" key={p.id}>
            <h3>{p.name}</h3>
            <p className="art-tagline">{p.tagline}</p>
            <dl className="art-notes">
              <div><dt>Top</dt><dd>{p.notes.top}</dd></div>
              <div><dt>Heart</dt><dd>{p.notes.heart}</dd></div>
              <div><dt>Base</dt><dd>{p.notes.base}</dd></div>
            </dl>
          </div>
        </div>

        <div className="art-stage">
          <Mandala />
          <Box3D ref={inner} product={p} height="min(58vh, 520px)" className="art-box" />
        </div>
      </div>

      <div className="art-progress" role="tablist" aria-label="Fragrances">
        {products.map((pr, i) => (
          <button key={pr.id} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => jump(i)}>
            <i style={{ background: pr.color }} />{pr.name}
          </button>
        ))}
      </div>
    </section>
  )
}
