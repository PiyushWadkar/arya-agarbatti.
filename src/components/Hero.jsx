import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToId } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ ready }) {
  const root = useRef(null)
  const [videoOn, setVideoOn] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hero-stage', {
        scale: 1.08,
        opacity: 0
      })

      gsap.set('.hero-fade', {
        opacity: 0,
        y: 24
      })
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!ready) return

    const ctx = gsap.context(() => {
      gsap.timeline()
        .to('.hero-stage', {
          scale: 1,
          opacity: 1,
          duration: 2,
          ease: 'power3.out'
        }, 0)
        .to('.hero-fade', {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out'
        }, 1.2)

      gsap.to('.hero-video-wrap', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }, root)

    return () => ctx.revert()
  }, [ready])

  return (
    <section className="hero" id="top" ref={root}>
      <h1 className="sr-only">
        Arya Agarbatti, the fragrance of peace
      </h1>

      <div className="hero-stage">
        <div className="hero-video-wrap">
          <img
            className="hero-poster"
            src="/images/hero-poster.jpg"
            alt=""
          />

          {!videoFailed && (
            <video
              className={`hero-video ${videoOn ? 'on' : ''}`}
              src="/videos/arya-hero-video-fixed.mp4"
              poster="/images/hero-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onCanPlay={() => setVideoOn(true)}
              onError={() => setVideoFailed(true)}
            />
          )}
        </div>
      </div>

      <div className="hero-cta">
        <button
          className="btn btn-gold hero-fade"
          onClick={() => scrollToId('collection')}
        >
          Explore the collection
        </button>
      </div>

      <button
        className="hero-cue hero-fade"
        onClick={() => scrollToId('about')}
        aria-label="Scroll to About"
      >
        <span>Scroll</span>
        <i />
      </button>
    </section>
  )
}