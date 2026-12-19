import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToId } from '../lib/scroll'
import { driftBlobs } from '../lib/useBlobs'

gsap.registerPlugin(ScrollTrigger)

const Mandala = () => (
  <svg className="her-mandala" viewBox="-200 -200 400 400" aria-hidden="true">
    <circle r="190" /><circle r="150" /><circle r="62" />
    {Array.from({ length: 16 }).map((_, i) => (<ellipse key={i} cx="0" cy="-106" rx="19" ry="42" transform={`rotate(${i * 22.5})`} />))}
    {Array.from({ length: 32 }).map((_, i) => (<line key={i} x1="0" y1="-190" x2="0" y2="-176" transform={`rotate(${i * 11.25})`} />))}
  </svg>
)

const panels = [
  {
    no: '01', tone: '#efb99c',
    img: '/images/making-worker.jpg',
    alt: 'A maker aligning bundles of bamboo sticks at the rolling machine',
    title: 'Steady hands at the machine',
    text: 'A guide rail feeds the bamboo while the maker aligns every bundle by hand. Nothing moves on until it passes her eye.',
  },
  {
    no: '02', tone: '#f2c36b',
    img: '/images/making-rolling.jpg',
    alt: 'Freshly coated golden incense sticks being gathered by hand',
    title: 'Rolled in a golden coat',
    text: 'Fragrant paste is coated onto slim bamboo, then gathered, straightened and set aside to dry.',
  },
  {
    no: '03', tone: '#b7cfa9',
    img: '/images/making-drying.jpg',
    alt: 'Colour-coded stacks of incense sticks drying in a bright workshop hall',
    title: 'Dried slowly, in daylight',
    text: 'Rose, lavender, mogra and sandalwood rest in stacks across a bright hall. Slow drying keeps each scent true.',
  },
]

export default function Heritage() {
  const root = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      driftBlobs(root.current)
      mm.add('(min-width: 861px)', () => {
        const dist = () => track.current.scrollWidth - window.innerWidth
        const tween = gsap.to(track.current, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
        })
        gsap.fromTo('.her-bar i', { scaleX: 0 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true },
        })
        gsap.to('.her-mandala', {
          rotation: 120, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true },
        })
        gsap.utils.toArray('.her-photo').forEach((el) => {
          const trig = { trigger: el.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true }
          // photo grows into focus at the centre of the screen, then eases away
          gsap.timeline({ scrollTrigger: trig })
            .fromTo(el, { scale: 0.86, y: 50 }, { scale: 1, y: 0, ease: 'none', duration: 0.5 })
            .to(el, { scale: 0.92, y: -40, ease: 'none', duration: 0.5 })
          // the picture slides inside its frame for depth
          gsap.fromTo(el.querySelector('img'), { xPercent: -9 }, { xPercent: 9, ease: 'none', scrollTrigger: trig })
        })
        gsap.utils.toArray('.her-text').forEach((el) => {
          gsap.fromTo(el, { x: 120, opacity: 0 }, {
            x: -40, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: el.parentElement, containerAnimation: tween, start: 'left 95%', end: 'left 35%', scrub: true },
          })
        })
      })
      mm.add('(max-width: 860px)', () => {
        gsap.utils.toArray('.her-panel').forEach((el) => {
          gsap.from(el.querySelector('.her-photo'), {
            scale: 0.9, y: 60, opacity: 0, duration: 1.1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          })
        })
      })
    }, root)
    return () => { mm.revert(); ctx.revert() }
  }, [])

  return (
    <section className="heritage" id="heritage" ref={root}>
      <div className="blob b-rose" style={{ top: '-12%', left: '-6%' }} />
      <div className="blob b-lav" style={{ top: '38%', right: '-8%' }} />
      <div className="blob b-gold" style={{ bottom: '-18%', left: '34%' }} />
      <div className="blob b-mint" style={{ top: '-10%', right: '22%' }} />
      <Mandala />
      <div className="her-bar" aria-hidden="true"><i /></div>
      <div className="her-track" ref={track}>
        <div className="her-intro">
          <h2 className="h2">Our heritage and craftsmanship</h2>
          <p className="lead">
            Every box of Arya begins on a workshop floor, where makers roll, cut and dry each stick with
            practised hands. Machines keep the line straight. People decide when it is right.
          </p>
        </div>

        {panels.map((pn) => (
          <article className="her-panel" key={pn.title}>
            <div className="her-photo" style={{ '--tone': pn.tone }}>
              <img src={pn.img} alt={pn.alt} loading="lazy" draggable="false" />
            </div>
            <div className="her-text">
              <span className="her-no">{pn.no}</span>
              <h3>{pn.title}</h3>
              <p>{pn.text}</p>
            </div>
          </article>
        ))}

        <div className="her-end">
          <p className="her-quote">Craft you can trace, from the bamboo to the box.</p>
          <button className="btn btn-dark" onClick={() => scrollToId('contact')}>Talk to our team</button>
        </div>
      </div>
    </section>
  )
}
