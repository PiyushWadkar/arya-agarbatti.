import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { products } from '../data/products'
import { scrollToId, prefersReducedMotion } from '../lib/scroll'
import { driftBlobs } from '../lib/useBlobs'
import Box3D from './Box3D'

gsap.registerPlugin(ScrollTrigger)
const N = products.length
const AUTOPLAY_MS = 4000

// slot -1 = left, 0 = centre, 1 = right, 2 = parked out of sight on the right
const slotPose = (d, gap) => {
  if (d === 0) return { x: 0, y: 0, z: 0, rotationY: 0, scale: 1, opacity: 1 }
  if (d === 1) return { x: gap, y: 26, z: -120, rotationY: 0, scale: 0.84, opacity: 0.72 }
  if (d === -1) return { x: -gap, y: 26, z: -120, rotationY: 0, scale: 0.84, opacity: 0.72 }
  return { x: gap * 1.7, y: 40, z: -260, rotationY: 0, scale: 0.7, opacity: 0 }
}

export default function Collection() {
  const root = useRef(null)
  const cards = useRef([])
  const prevD = useRef([])
  const box = useRef(null)
  const sway = useRef(null)
  const drag = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const activeRef = useRef(0)
  const p = products[active]
  activeRef.current = active

  const place = (animate) => {
    const cw = cards.current[0].offsetWidth
    const gap = cw * 1.04
    cards.current.forEach((c, i) => {
      let d = (((i - activeRef.current) % N) + N) % N
      if (d === N - 1) d = -1
      const pose = slotPose(d, gap)
      const was = prevD.current[i]
      prevD.current[i] = d
      gsap.set(c, { zIndex: 10 - Math.abs(d) })
      if (!animate || was === undefined) { gsap.set(c, pose); return }
      if (Math.abs(d - was) > 1.6) {
        // card wraps round the back: hop to its new slot unseen, then fade in
        gsap.set(c, { ...pose, opacity: 0 })
        gsap.to(c, { opacity: pose.opacity, duration: 0.8, delay: 0.25, ease: 'power2.out' })
      } else {
        gsap.to(c, { ...pose, duration: 1.4, ease: 'expo.inOut', overwrite: 'auto' })
        const img = c.querySelector('img')
        if (d === 0) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 2, ease: 'power3.out' })
      }
    })
  }

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      driftBlobs(root.current)
      place(false)
      const onResize = () => place(false)
      window.addEventListener('resize', onResize)
      gsap.from('.col-stage', { y: 90, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.col-stage', start: 'top 88%' } })
      gsap.from('.col-head > *', { y: 30, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.col-head', start: 'top 85%' } })
      ScrollTrigger.create({ trigger: root.current, start: 'top 70%', end: 'bottom 20%', onToggle: (s) => setInView(s.isActive) })
      return () => window.removeEventListener('resize', onResize)
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => { place(true) }, [active])

  // automatic slide: pauses on hover/drag, when off-screen, or in a hidden tab
  useEffect(() => {
    if (paused || !inView || prefersReducedMotion()) return
    const id = setInterval(() => {
      if (!document.hidden) setActive((a) => (a + 1) % N)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, inView, active])

  // the packet turns on its own, round and round
  useEffect(() => {
    sway.current?.kill()
    gsap.fromTo(box.current, { rotationY: -200 }, {
      rotationY: -20, duration: 1.4, ease: 'power3.out',
      onComplete: () => { sway.current = gsap.to(box.current, { rotationY: '+=360', duration: 11, ease: 'none', repeat: -1 }) },
    })
    return () => sway.current?.kill()
  }, [active])

  const go = (d) => setActive((a) => (a + d + N) % N)
  const onDown = (e) => { drag.current = e.clientX; setPaused(true) }
  const onUp = (e) => {
    if (drag.current !== null) {
      const dx = e.clientX - drag.current
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    }
    drag.current = null
    setPaused(false)
  }
  const onKey = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }

  return (
    <section className="section collection" id="collection" ref={root} style={{ '--tint': p.tint, '--c': p.color }}>
      <div className="blob b-rose" style={{ top: '6%', left: '-6%' }} />
      <div className="blob b-mint" style={{ bottom: '4%', right: '-8%' }} />
      <div className="wrap">
        <div className="col-head">
          <h2 className="h2">Signature collection</h2>
          <p className="lead">Four scents, each balanced from the first light to the last ember.</p>
        </div>
      </div>

      <div
        className="col-stage" tabIndex={0} onKeyDown={onKey}
        onPointerLeave={() => { drag.current = null; setPaused(false) }}
        onPointerDown={onDown} onPointerUp={onUp}
        aria-label="Fragrance carousel. It advances automatically; use left and right arrow keys to move."
      >
        <div className="col-ring">
          {products.map((pr, i) => (
            <figure key={pr.id} ref={(el) => (cards.current[i] = el)} className={`col-card ${i === active ? 'is-active' : ''}`} onClick={() => setActive(i)}>
              <img src={pr.scene} alt={`${pr.name} incense with its box and holder`} draggable="false" />
              <figcaption style={{ '--c': pr.color }}>{pr.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="col-detail" style={{ '--tint': p.tint, '--c': p.color }}>
          <div className="col-box">
            <Box3D ref={box} product={p} height="min(46vh, 380px)" />
          </div>
          <div className="col-info" key={p.id}>
            <h3 className="col-name">{p.name}</h3>
            <p className="col-tag">{p.tagline}</p>
            <p className="col-about">{p.about}</p>
            <button className="btn btn-gold" onClick={() => scrollToId('contact')}>Request {p.name}</button>
          </div>
        </div>
      </div>
    </section>
  )
}
