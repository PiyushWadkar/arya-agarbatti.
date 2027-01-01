import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { scrollToId } from '../lib/scroll'
import './hero-live.css'

// positions are % of the 16:9 video frame: [id, name, left, width]
const packs = [['rose', 'Rose', 44.6, 7.1], ['lavender', 'Lavender', 51.8, 6.8], ['mogra', 'Mogra', 58.7, 6], ['sandalwood', 'Sandalwood', 64.8, 7.8]]

export default function Hero({ ready }) {
  const root = useRef(null)
  const video = useRef(null)
  // each fragrance has 3 seconds of the 12 second video
  const show = (i) => { if (video.current) { video.current.currentTime = i * 3 + 0.1; video.current.play().catch(() => {}) } }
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
              ref={video}
              disablePictureInPicture
              aria-hidden="true"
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

          <div className="hero-hot">
            {packs.map(([id, name, left, width], i) => (
              <a key={id} className="hero-pack" href={`/collection.html?f=${id}`} aria-label={`Shop ${name}`} style={{ left: `${left}%`, width: `${width}%` }} onPointerEnter={(e) => e.pointerType === 'mouse' && show(i)}>
                <span>Shop {name}</span>
              </a>
            ))}
            {packs.map(([id, name], i) => (
              <button key={id} className="hero-pick" aria-label={`Show ${name}`} style={{ left: `${6.4 + i * 2.05}%` }} onClick={() => show(i)} />
            ))}
          </div>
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