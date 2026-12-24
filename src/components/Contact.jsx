import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion, scrollToId } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

const kinds = ['Retail store', 'Wholesale', 'Private label', 'Temples and events']
const notes = ['Stock Arya fragrances on your shelves.', 'Order in quantity for your distribution.', 'Plan incense under your own brand.', 'Supply for temples, gatherings and occasions.']
const map = 'https://www.google.com/maps?q=Maharashtra,India'
const connect = [
  ['Email', 'hello@aryaagarbatti.com', 'mailto:hello@aryaagarbatti.com', '#efb99c'],
  ['Phone', '+91 00000 00000', 'tel:+910000000000', '#f2c36b'],
  ['WhatsApp', 'Message us', 'https://wa.me/910000000000', '#b7cfa9'],
  ['Location', 'Maharashtra, India', map, '#d9bf94'],
]
const icons = [
  'M3 6h18v12H3zM3 7l9 7 9-7',
  'M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2A16 16 0 0 1 4 5c0-1 1-2 2-2z',
  'M4 20l1.4-4.2A8 8 0 1 1 8.5 18.700z',
  'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
]
const out = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})

export default function Contact() {
  const root = useRef(null)
  const [kind, setKind] = useState(kinds[0])
  const [sent, setSent] = useState(false)
  const still = prefersReducedMotion()

  useLayoutEffect(() => {
    if (still) return
    const ctx = gsap.context((self) => {
      const q = self.selector
      q('[data-in]').forEach((group) => gsap.from(group.children, {
        x: +group.dataset.in, z: -80, rotationY: +group.dataset.in / 6, opacity: 0, transformPerspective: 900,
        stagger: 0.1, duration: 1, ease: 'power3.out', clearProps: 'all',
        scrollTrigger: { trigger: group, start: 'top 85%', once: true },
      }))
    }, root)
    return () => ctx.revert()
  }, [still])

  const tilt = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    gsap.to(el, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 12, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 12, y: -6, transformPerspective: 800, duration: 0.5, overwrite: 'auto' })
  }
  const untilt = (e) => gsap.to(e.currentTarget, { rotationX: 0, rotationY: 0, y: 0, duration: 0.7, overwrite: 'auto' })
  const hover = { onPointerMove: tilt, onPointerLeave: untilt }

  const enquire = (k) => { setKind(k); setSent(false); scrollToId('message') }

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    gsap.fromTo('.con-sent', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
  }

  return (
    <div className="cp contact" id="contact" ref={root}>
      <section className="cp-hero">
        <div className="cp-copy">
          <h1>We’d love to hear from you.</h1>
          <p className="lead">Business enquiries and partnerships. Tell us what you need and we will get back to you.</p>
          <button className="btn btn-dark" onClick={() => scrollToId('message')}>Send an enquiry</button>
        </div>
        <div className="cp-film">
          <video src="/videos/contact-hero.mp4" poster="/images/contact-hero-poster.jpg" autoPlay={!still} muted playsInline preload="auto" aria-hidden="true"
            onEnded={(e) => { e.currentTarget.currentTime = 2; e.currentTarget.play() }} />
          <button className="cp-hit" aria-label="Send an enquiry" onClick={() => scrollToId('message')} />
        </div>
      </section>

      <section className="wrap cp-block">
        <h2 className="h2">Connect with Arya</h2>
        <p className="cp-sub">Choose whichever way suits you best.</p>
        <div className="cp-cards" data-in="60">
          {connect.map(([label, value, href, color], n) => (
            <a key={label} className="cp-card" href={href} {...out(href)} {...hover}>
              <i style={{ background: color }}><svg viewBox="0 0 24 24"><path d={icons[n]} /></svg></i><h3>{label}</h3><span>{value}</span>
            </a>
          ))}
        </div>
        <p className="cp-hours">Monday to Saturday, 10 am to 6 pm</p>
      </section>

      <section className="wrap cp-block cp-band">
        <h2 className="h2">Business and partnership enquiries</h2>
        <p className="cp-sub">Pick the option closest to what you need and we will fill it into the form.</p>
        <div className="cp-cards" data-in="-60">
          {kinds.map((k, n) => (
            <button key={k} className="cp-card cp-biz" onClick={() => enquire(k)} {...hover}>
              <h3>{k}</h3><span>{notes[n]}</span><b>Enquire</b>
            </button>
          ))}
        </div>
      </section>

      <section className="wrap cp-block cp-message" id="message">
        <div>
          <h2 className="h2">Send us a message</h2>
          <p className="cp-sub">Share a few details and our team will reply within two working days.</p>
        </div>
        <div data-in="80">
        <div className="con-form">
          {sent ? (
            <div className="con-sent" role="status">
              <h3>Thank you. Your enquiry is in.</h3>
              <p>We have noted your {kind.toLowerCase()} enquiry and will reply by email.</p>
              <button className="btn btn-line" onClick={() => setSent(false)}>Send another enquiry</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <fieldset className="kinds">
                <legend>What do you need?</legend>
                {kinds.map((k) => (
                  <label key={k} className={k === kind ? 'on' : ''}>
                    <input type="radio" name="kind" value={k} checked={k === kind} onChange={() => setKind(k)} />
                    {k}
                  </label>
                ))}
              </fieldset>
              <div className="row">
                <label className="field"><span>Your name</span><input required name="name" autoComplete="name" /></label>
                <label className="field"><span>Business name</span><input name="business" autoComplete="organization" /></label>
              </div>
              <div className="row">
                <label className="field"><span>Email</span><input required type="email" name="email" autoComplete="email" /></label>
                <label className="field"><span>Phone</span><input type="tel" name="phone" autoComplete="tel" /></label>
              </div>
              <label className="field"><span>How can we help?</span><textarea required name="message" rows="4" /></label>
              <button className="btn btn-dark" type="submit">Send enquiry</button>
            </form>
          )}
        </div>
        </div>
      </section>

      <section className="wrap cp-block cp-band">
        <h2 className="h2">Find us</h2>
        <p className="cp-sub">Our location and social pages.</p>
        <div className="cp-find" data-in="-50">
          <div>
            <h3>Our workshop</h3>
            <p>Maharashtra, India</p>
            <a className="btn btn-line" href={map} target="_blank" rel="noreferrer">Open in Google Maps</a>
            <p className="cp-social">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            </p>
          </div>
          <iframe title="Map of Maharashtra, India" src={map + '&output=embed'} loading="lazy" />
        </div>
      </section>
    </div>
  )
}
