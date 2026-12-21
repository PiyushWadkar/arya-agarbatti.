import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToId } from '../lib/scroll'
import { products } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

const Insta = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>)
const Fb = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V8.5z" /></svg>)
const Mail = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>)

const Mandala = () => (
  <svg className="foot-mandala" viewBox="-200 -200 400 400" aria-hidden="true">
    <circle r="190" /><circle r="150" /><circle r="62" />
    {Array.from({ length: 16 }).map((_, i) => (<ellipse key={i} cx="0" cy="-106" rx="19" ry="42" transform={`rotate(${i * 22.5})`} />))}
    {Array.from({ length: 32 }).map((_, i) => (<line key={i} x1="0" y1="-190" x2="0" y2="-176" transform={`rotate(${i * 11.25})`} />))}
  </svg>
)

export default function Footer() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.foot-word', { yPercent: 35, rotationX: -55, opacity: 0, transformOrigin: '50% 100%' },
        { yPercent: 0, rotationX: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: '.foot-wordwrap', start: 'top bottom', end: 'bottom bottom', scrub: true } })
      gsap.to('.foot-mandala', { rotation: 160, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } })
      gsap.from('.foot-cta > *', { y: 36, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.foot-cta', start: 'top 88%' } })
      gsap.from('.foot-col', { y: 36, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.foot-grid', start: 'top 90%' } })
    }, root)
    return () => ctx.revert()
  }, [])

  const go = (id) => (e) => { e.preventDefault(); scrollToId(id) }

  return (
    <footer className="footer" ref={root}>
      <Mandala />
      <div className="foot-stripe" aria-hidden="true" />

      <div className="wrap">
        <div className="foot-cta">
          <h2>Bring the fragrance of peace to your shelves.</h2>
          <a href="#contact" className="btn btn-gold" onClick={go('contact')}>Business enquiries</a>
        </div>

        <div className="foot-grid">
          <div className="foot-col foot-brand">
            <a href="#top" className="foot-logo" onClick={go('top')} aria-label="Arya Agarbatti, back to top">
              <span>Arya</span><small>Agarbatti</small>
            </a>
            <p className="foot-tag">The Fragrance of Peace</p>
            <p className="foot-sub">Hand-finished incense from Maharashtra, India.</p>
            <div className="foot-social">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Insta /></a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Fb /></a>
              <a href="mailto:hello@aryaagarbatti.com" aria-label="Email"><Mail /></a>
            </div>
          </div>

          <nav className="foot-col" aria-label="Explore">
            <h4>Explore</h4>
            <a href="#about" onClick={go('about')}>About</a>
            <a href="#collection" onClick={go('collection')}>Collection</a>
            <a href="#fragrance" onClick={go('fragrance')}>The art of fragrance</a>
            <a href="#heritage" onClick={go('heritage')}>Heritage</a>
          </nav>

          <nav className="foot-col" aria-label="Fragrances">
            <h4>Fragrances</h4>
            {products.map((p) => (
              <a key={p.id} href="#collection" onClick={go('collection')}><i style={{ background: p.color }} />{p.name}</a>
            ))}
          </nav>

          <nav className="foot-col" aria-label="Get in touch">
            <h4>Get in touch</h4>
            <a href="#contact" onClick={go('contact')}>Business enquiries</a>
            <a href="mailto:hello@aryaagarbatti.com">hello@aryaagarbatti.com</a>
            <a href="tel:+910000000000">+91 00000 00000</a>
            <span>Mon to Sat, 10 am to 6 pm</span>
          </nav>
        </div>
      </div>

      <div className="foot-wordwrap" aria-hidden="true"><div className="foot-word">Arya</div></div>

      <div className="wrap foot-bottom">
        <span>© {new Date().getFullYear()} Arya Agarbatti. All rights reserved.</span>
        <button onClick={() => scrollToId('top')} aria-label="Back to top"><i />Back to top</button>
      </div>
    </footer>
  )
}
