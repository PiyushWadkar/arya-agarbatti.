import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { driftBlobs } from '../lib/useBlobs'
import Navbar from '../components/Navbar'
import { products } from '../data/products'
import Footer from '../components/Footer'
import { initSmoothScroll, destroySmoothScroll, scrollToY, prefersReducedMotion } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

const values = [
  ['Natural by intent', 'Fine botanicals, wood powders and plant binders. Nothing that shouts.', 'We blend traditional Indian fragrances into sticks that smell like the thing they promise.', ['Fine botanicals', 'Wood powders', 'Plant binders'], '#8f2738'],
  ['Finished by hand', 'Every bundle is checked, aligned and packed by people, not just machines.', 'A guide rail feeds the bamboo while the maker aligns each bundle. Nothing moves on until it passes her eye.', ['Checked', 'Aligned', 'Packed'], '#233d70'],
  ['Gentle on the room', 'A clean, even burn with a soft trail of smoke that never overwhelms.', 'No loud perfumes and no harsh smoke, so the fragrance settles quietly into your home.', ['Even burn', 'Soft smoke', 'Calm fragrance'], '#185443'],
]
const svg = (d) => () => <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const icons = [
  svg('M6 26C6 13 14 6 27 5c0 13-6 21-19 21zM6 26 18 14'),
  svg('M11 17V8a2 2 0 0 1 4 0v7m0-8a2 2 0 0 1 4 0v8m0-6a2 2 0 0 1 4 0v9c0 5-3 8-8 8-4 0-6-2-8-6l-3-5a2 2 0 0 1 3-2l2 3'),
  svg('M4 11h15a4 4 0 1 0-4-4M4 17h21a4 4 0 1 1-4 4M4 23h10'),
]
const aims = [
  ['Calmer homes', 'We hope more evenings begin with a quiet, gentle scent.'],
  ['Honest fragrance', 'We want every stick to keep smelling like the thing it promises.'],
  ['People at the centre', 'As we grow, we want practised hands to stay part of the craft.'],
]
const quality = [['Aligned by hand', 'A maker looks over every bundle.'], ['Dried slowly', 'Slow drying keeps each scent true.'], ['Even burn', 'Sticks made to burn evenly.'], ['Packed fresh', 'Packed to reach you fresh.']]
const ring = (n, el) => Array.from({ length: n }, (_, k) => <i key={k} style={{ '--a': `${(360 / n) * k}deg` }} className={el} />)
const Title = ({ children }) => (
  <h2 className="h2" aria-label={children}>{children.split(' ').map((w, k) => <span className="ap-w" key={k} aria-hidden="true"><span>{w}</span>&nbsp;</span>)}</h2>
)
const steps = [
  ['Blend', 'Traditional fragrances, wood powders and plant binders come together.', <div className="ap-bloom" key="v">{ring(12, 'ap-petal')}</div>],
  ['Roll', 'Fragrant paste is coated onto slim bamboo.', <img key="v" src="/images/making-worker.jpg" alt="A maker guiding bamboo sticks at the rolling machine" />],
  ['Dry', 'Sticks rest in stacks across a bright hall.', <img key="v" src="/images/making-drying.jpg" alt="Coloured incense sticks drying in the workshop" />],
  ['Pack', 'Bundles are aligned by hand and packed.', <div className="ap-bundle" key="v">{ring(14, 'ap-rod')}</div>],
]

export default function AboutPage() {
  const root = useRef(null)
  const still = prefersReducedMotion()

  useEffect(() => {
    initSmoothScroll()
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => { window.removeEventListener('load', refresh); destroySmoothScroll() }
  }, [])

  // Home-section links in the shared Navbar/Footer need to leave this page.
  const leave = (e) => {
    const hash = e.target.closest('a')?.getAttribute('href')
    if (!hash?.startsWith('#')) return
    e.preventDefault(); e.stopPropagation()
    if (hash === '#about') scrollToY(0)
    else window.location.assign(hash === '#top' ? '/' : '/' + hash)
  }

  const tilt = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    gsap.to(el, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 16, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 12, transformPerspective: 900, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })
  }
  const untilt = (e) => gsap.to(e.currentTarget, { rotationX: 0, rotationY: 0, duration: 0.8, overwrite: 'auto' })
  const hover = { onPointerMove: tilt, onPointerLeave: untilt }

  useLayoutEffect(() => {
    if (still) return
    const ctx = gsap.context((self) => {
      const q = self.selector
      const scrub = (trigger, o) => ({ trigger, scrub: 1.2, start: 'top bottom', end: 'bottom top', ...o })
      const once = (trigger) => ({ trigger, start: 'top 82%' })
      driftBlobs(root.current)
      gsap.from('.ap-hero .hero-stage', { scale: 1.08, opacity: 0, duration: 2, ease: 'power3.out' })
      gsap.to('.ap-hero .hero-video-wrap', { yPercent: 6, ease: 'none', scrollTrigger: scrub('.ap-hero', { start: 'top top' }) })
      gsap.to('.ap-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
      q('main .h2').forEach((h) => gsap.from(h.querySelectorAll('.ap-w > span'), { yPercent: 110, rotationX: -80, duration: 1.2, stagger: 0.08, ease: 'power4.out', scrollTrigger: once(h) }))
      q('.ap-mask').forEach((m) => gsap.fromTo(m, { clipPath: 'inset(100% 0 0 0 round 999px 999px 20px 20px)' }, { clipPath: 'inset(0% 0 0 0 round 999px 999px 20px 20px)', duration: 1.6, ease: 'power4.inOut', scrollTrigger: once(m) }))
      q('[data-speed]').forEach((el) => gsap.fromTo(el, { y: +el.dataset.speed }, { y: -el.dataset.speed, ease: 'none', scrollTrigger: scrub(el.closest('section')) }))
      gsap.from('.ap-text > *', { y: 36, opacity: 0, duration: 1.1, stagger: 0.14, ease: 'power3.out', scrollTrigger: once('.ap-text') })
      gsap.from('.ap-scents li', { y: 50, opacity: 0, rotationX: -40, transformPerspective: 800, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: once('.ap-scents') })
      q('.ap-value').forEach((row, k) => {
        const side = k % 2 ? 1 : -1
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 80%' }, defaults: { ease: 'power3.out', duration: 1.4 } })
        tl.from(row.querySelector('.ap-art'), { x: 60 * side, rotationY: 28 * side, opacity: 0, transformPerspective: 1100 })
          .from(row.querySelectorAll('.ap-info > *'), { y: 34, opacity: 0, stagger: 0.12, duration: 1 }, 0.2)
        gsap.fromTo(row.querySelector('.ap-icon'), { y: 30 }, { y: -30, ease: 'none', scrollTrigger: scrub(row) })
      })
      gsap.from('.ap-step', { y: 90, rotationY: -40, opacity: 0, transformPerspective: 900, duration: 1.3, stagger: 0.18, ease: 'power3.out', scrollTrigger: once('.ap-track') })
      gsap.from('.ap-line', { scaleX: 0, ease: 'none', scrollTrigger: scrub('.ap-track', { start: 'top 90%', end: 'top 35%' }) })
      gsap.to('.ap-spin', { rotation: 360, duration: 80, repeat: -1, ease: 'none' })
      gsap.to('.ap-bundle', { rotationY: 360, duration: 16, repeat: -1, ease: 'none' })
      gsap.from('.ap-check', { x: 80, rotationY: -35, opacity: 0, duration: 1.1, stagger: 0.15, ease: 'power3.out', scrollTrigger: once('.ap-checks') })
      gsap.fromTo('.ap-zoom', { scale: 1.22, yPercent: -4 }, { scale: 1.04, yPercent: 4, ease: 'none', scrollTrigger: scrub('.ap-focus') })
      gsap.fromTo('.ap-sheen', { xPercent: -160 }, { xPercent: 260, duration: 2.4, ease: 'sine.inOut', repeat: -1, repeatDelay: 2.5 })
      gsap.to('.ap-window', { y: -14, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.fromTo('.ap-banner', { clipPath: 'inset(12% 18% 12% 18% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: scrub('.ap-banner', { start: 'top 95%', end: 'center 55%' }) })
      gsap.fromTo('.ap-banner img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: scrub('.ap-banner') })
      gsap.from('.ap-aims li', { y: 50, opacity: 0, duration: 1.2, stagger: 0.16, ease: 'power3.out', scrollTrigger: once('.ap-aims') })

    }, root)
    return () => { ctx.revert() }
  }, [still])

  return (
    <div ref={root} onClickCapture={leave}>
      <Navbar ready />
      <i className="ap-progress" aria-hidden="true" />
      <main>
        <section className="hero ap-hero" id="top">
          <h1 className="ap-sr">About Arya Agarbatti</h1>
          <div className="hero-stage"><div className="hero-video-wrap">
            <video className="hero-video on" src="/videos/about-hero.mp4" poster="/images/about/poster.jpg" autoPlay={!still} controls={still} muted loop playsInline preload="auto" aria-label="The story of Arya Agarbatti in moving picture cards" />
          </div></div>
          {!still && <button className="hero-cue" onClick={() => scrollToY(window.innerHeight * 0.9)} aria-label="Scroll to our story"><span>Scroll</span><i /></button>}
        </section>

        <section className="section ap-story">
          <div className="wrap ap-two">
            <div>
              <Title>Our story</Title>
              <div className="ap-text">
                <p className="ap-big">Arya Agarbatti began with a simple idea: the scent of a home should calm it.</p>
                <p>We blend traditional Indian fragrances into sticks that burn evenly and smell like the thing they promise. No loud perfumes, no harsh smoke.</p>
                <p>Every box begins on a workshop floor, where makers roll, cut and dry each stick with practised hands. Machines keep the line straight. People decide when it is right.</p>
                <blockquote>Craft you can trace, from the bamboo to the box.</blockquote>
              </div>
            </div>
            <div className="ap-collage">
              <i className="ap-arch" data-speed="20" aria-hidden="true" />
              <div className="ap-main" data-speed="30"><img className="ap-mask" {...hover} src="/images/about/rolling.jpg" alt="A woman hand-rolling incense beside flowers and herbs" /></div>
              <div className="ap-inset" data-speed="80"><img src="/images/making-rolling.jpg" alt="Coated incense sticks being gathered by hand" /></div>
              <div className="ap-seal" aria-hidden="true">
                <svg viewBox="0 0 120 120" className="ap-spin"><path id="seal" fill="none" d="M60 16a44 44 0 1 1-.1 0" /><text><textPath href="#seal" textLength="270">Hand finished • Naturally scented •</textPath></text></svg>
              </div>
            </div>
          </div>
          <ul className="wrap ap-scents">
            {products.map((p) => <li key={p.id} style={{ '--c': p.color }}><h3>{p.name}</h3><p>{p.tagline}</p></li>)}
          </ul>
        </section>

        <section className="section ap-stand">
          <div className="wrap">
            <Title>What we stand for</Title>
            <p className="ap-intro">Three things guide every stick: what goes into it, who finishes it and how it feels in your room.</p>
            {values.map(([t, lead, more, tags, c], k) => {
              const Icon = icons[k]
              return (
                <article className="ap-value" key={t} style={{ '--c': c }}>
                  <div className="ap-art"><div {...hover}>
                    <i className="ap-dial ap-spin" aria-hidden="true" />
                    <span className="ap-icon" aria-hidden="true"><Icon /></span>
                  </div></div>
                  <div className="ap-info">
                    <h3>{t}</h3>
                    <p className="ap-big">{lead}</p>
                    <p>{more}</p>
                    <ul>{tags.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="section ap-how">
          <Title>How it’s made</Title>
          <div className="wrap">
            <i className="ap-line" aria-hidden="true" />
            <ol className="ap-track">
              {steps.map(([t, d, v], k) => (
                <li className="ap-step" key={t}><div {...hover}>
                  <div className="ap-visual">{v}</div>
                  <span className="ap-no">{k + 1}</span><h3>{t}</h3><p>{d}</p>
                </div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section ap-quality">
          <div className="blob b-gold" style={{ bottom: 0, right: '-10%' }} />
          <div className="wrap ap-two">
            <div className="ap-focus">
              <div className="ap-mask ap-window" {...hover}>
                <img className="ap-zoom" src="/images/about/stick.jpg" alt="An incense stick burning among rose petals" />
                <i className="ap-sheen" aria-hidden="true" />
              </div>
            </div>
            <div>
              <Title>Our commitment to quality</Title>
              <ul className="ap-checks">{quality.map(([t, d]) => <li className="ap-check" key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section ap-vision">
          <div className="wrap">
            <Title>Our vision for tomorrow</Title>
            <p className="ap-intro">A calmer moment in every home, carried by a gentle fragrance.</p>
            <div className="ap-banner"><img src="/images/g-intro-2.webp" alt="Arya Agarbatti incense smoke rising from a brass holder" loading="lazy" /></div>
            <ul className="ap-aims">
              {aims.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
            </ul>
            <a className="btn btn-gold" href="/#collection">Explore fragrances</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
