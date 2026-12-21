import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { driftBlobs } from '../lib/useBlobs'

gsap.registerPlugin(ScrollTrigger)

const kinds = ['Retail store', 'Wholesale', 'Private label', 'Temples and events']

export default function Contact() {
  const root = useRef(null)
  const [kind, setKind] = useState(kinds[0])
  const [sent, setSent] = useState(false)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      driftBlobs(root.current)
      gsap.from('.con-info > *', {
        y: 30, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.con-info', start: 'top 80%' },
      })
      gsap.fromTo('.con-form', { rotationY: 16, rotationX: 5, z: -120, opacity: 0.2, transformOrigin: '0% 50%' },
        { rotationY: 0, rotationX: 0, z: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: '.con-form', start: 'top 95%', end: 'top 45%', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    gsap.fromTo('.con-sent', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
  }

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="blob b-mint" style={{ top: '-8%', left: '-8%' }} />
      <div className="blob b-rose" style={{ bottom: '-6%', left: '26%' }} />
      <div className="blob b-lav" style={{ top: '10%', right: '-8%' }} />
      <div className="blob b-gold" style={{ bottom: '4%', right: '10%' }} />
      <div className="wrap con-grid">
        <div className="con-info">
          <h2 className="h2">Contact and business enquiries</h2>
          <p className="lead">
            Stocking Arya in your store, supplying a temple or planning a private label? Tell us what you
            need and our team will reply within two working days.
          </p>
          <dl className="con-list">
            <div><dt><i style={{ background: "#efb99c" }} />Email</dt><dd><a href="mailto:hello@aryaagarbatti.com">hello@aryaagarbatti.com</a></dd></div>
            <div><dt><i style={{ background: "#f2c36b" }} />Phone</dt><dd><a href="tel:+910000000000">+91 00000 00000</a></dd></div>
            <div><dt><i style={{ background: "#b7cfa9" }} />Workshop</dt><dd>Maharashtra, India</dd></div>
            <div><dt><i style={{ background: "#d9bf94" }} />Hours</dt><dd>Monday to Saturday, 10 am to 6 pm</dd></div>
          </dl>
        </div>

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
  )
}
