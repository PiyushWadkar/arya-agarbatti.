
import { Fragment, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { driftBlobs } from '../lib/useBlobs'
import { products } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

const title = 'Incense should arrive quietly, and stay gently.'.split(' ')

const values = [
  {
    c: 'rose',
    t: 'Natural by intent',
    d: 'Fine botanicals, wood powders and plant binders. Nothing that shouts.',
    image: '/images/about/stick.jpg',
    alt: 'Natural incense ingredients and bamboo sticks'
  },
  {
    c: 'lav',
    t: 'Finished by hand',
    d: 'Every bundle is checked, aligned and packed by people, not just machines.',
    image: '/images/about/rolling.jpg',
    alt: 'Traditional handcrafted incense rolling process'
  },
  {
    c: 'mint',
    t: 'Gentle on the room',
    d: 'A clean, even burn with a soft trail of smoke that never overwhelms.',
    image: '/images/g-intro-2.webp',
    alt: 'Incense burning gently with a soft trail of smoke'
  },
]

export default function About() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      driftBlobs(root.current)

      // Collage entrance animation
      gsap.timeline({
        scrollTrigger: {
          trigger: '.about-visual',
          start: 'top 78%'
        }
      })
        .from('.ab-a', {
          opacity: 0,
          rotationY: -35,
          x: -90,
          duration: 1.4,
          ease: 'power4.out'
        })
        .from('.ab-b', {
          opacity: 0,
          y: 140,
          rotation: 14,
          duration: 1.3,
          ease: 'power4.out'
        }, 0.25)
        .from('.ab-c', {
          opacity: 0,
          y: 120,
          rotation: -16,
          duration: 1.3,
          ease: 'power4.out'
        }, 0.4)
        .from('.ab-badge', {
          scale: 0,
          rotation: -140,
          duration: 1.2,
          ease: 'back.out(1.7)'
        }, 0.8)

      // Idle floating animation
      gsap.utils.toArray('.ab-in').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? 14 : -14,
          duration: 3 + i * 0.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        })
      })

      gsap.to('.ab-petal', {
        y: 'random(-26,26)',
        x: 'random(-20,20)',
        rotation: 'random(-60,60)',
        duration: 'random(3,5)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.2
      })

      // Collage scroll depth
      gsap.fromTo(
        '.about-collage',
        { rotationY: 10, rotationX: 4 },
        {
          rotationY: -8,
          rotationX: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      )

      // Headline animation
      gsap.from('.aw > span', {
        yPercent: 115,
        rotationX: -70,
        transformOrigin: '0% 100%',
        duration: 1.1,
        stagger: 0.07,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.about-title',
          start: 'top 82%'
        }
      })

      // Paragraph animation
      gsap.from('.about-copy > p', {
        opacity: 0,
        y: 28,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-copy > p',
          start: 'top 88%'
        }
      })

      // What we stand for animation
      gsap.from('.val', {
        opacity: 0,
        y: 70,
        rotationX: -25,
        transformOrigin: '50% 100%',
        duration: 1,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-values',
          start: 'top 88%'
        }
      })

      // Mouse parallax on collage
      const layers = gsap.utils.toArray('.ab-par').map((el) => ({
        x: gsap.quickTo(el, 'x', {
          duration: 1.2,
          ease: 'power3'
        }),
        y: gsap.quickTo(el, 'y', {
          duration: 1.2,
          ease: 'power3'
        }),
        d: parseFloat(el.dataset.depth),
      }))

      const move = (e) => {
        const r = root.current.getBoundingClientRect()
        const nx = (e.clientX - r.left) / r.width - 0.5
        const ny = (e.clientY - r.top) / r.height - 0.5

        layers.forEach((l) => {
          l.x(nx * l.d)
          l.y(ny * l.d)
        })
      }

      root.current.addEventListener('pointermove', move)

      // 3D tilt on value cards
      gsap.utils.toArray('.val').forEach((card) => {
        const rx = gsap.quickTo(card, 'rotationX', {
          duration: 0.6,
          ease: 'power3'
        })

        const ry = gsap.quickTo(card, 'rotationY', {
          duration: 0.6,
          ease: 'power3'
        })

        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect()

          ry(((e.clientX - r.left) / r.width - 0.5) * 14)
          rx(-((e.clientY - r.top) / r.height - 0.5) * 14)
        })

        card.addEventListener('pointerleave', () => {
          rx(0)
          ry(0)
        })
      })

      return () => {
        if (root.current) {
          root.current.removeEventListener('pointermove', move)
        }
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section about" id="about" ref={root}>

      {/* Background blobs */}

      <div
        className="blob b-rose"
        style={{ top: '4%', left: '-8%' }}
      />

      <div
        className="blob b-lav"
        style={{ top: '30%', right: '-10%' }}
      />

      <div
        className="blob b-gold"
        style={{ bottom: '8%', left: '30%' }}
      />

      {/* About introduction */}

      <div className="wrap about-grid">

        <div className="about-visual">

          <div className="about-collage">

            <div className="ab-item ab-a">
              <div className="ab-par" data-depth="26">
                <div className="ab-in">
                  <img
                    src="/images/g-intro-2.webp"
                    alt="Incense smoke rising above a brass holder strewn with petals"
                  />
                </div>
              </div>
            </div>

            <div className="ab-item ab-b">
              <div className="ab-par" data-depth="-42">
                <div className="ab-in">
                  <img
                    src="/images/making-drying.jpg"
                    alt="Colour-coded incense sticks drying in the workshop"
                  />
                </div>
              </div>
            </div>

            <div className="ab-item ab-c">
              <div className="ab-par" data-depth="54">
                <div className="ab-in">
                  <img
                    src="/images/making-worker.jpg"
                    alt="A maker guiding bamboo sticks through the rolling machine"
                  />
                </div>
              </div>
            </div>

            {/* Circular badge */}

            <div className="ab-item ab-badge" aria-hidden="true">
              <div className="ab-par" data-depth="-20">

                <svg viewBox="0 0 120 120" className="badge-svg">

                  <defs>
                    <path
                      id="circ"
                      d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"
                    />
                  </defs>

                  <circle
                    cx="60"
                    cy="60"
                    r="58"
                    className="badge-bg"
                  />

                  <text className="badge-text">
                    <textPath
                      href="#circ"
                      textLength="268"
                      lengthAdjust="spacing"
                    >
                      Hand finished • Naturally scented •
                    </textPath>
                  </text>

                  <circle
                    cx="60"
                    cy="60"
                    r="6"
                    className="badge-dot"
                  />

                </svg>

              </div>
            </div>

            {/* Decorative petals */}

            <i className="ab-petal p1" />
            <i className="ab-petal p2" />
            <i className="ab-petal p3" />
            <i className="ab-petal p4" />

          </div>
        </div>

        {/* About text */}

        <div className="about-copy">

          <h2
            className="h2 about-title"
            aria-label="Incense should arrive quietly, and stay gently."
          >

            {title.map((w, i) => (
              <Fragment key={i}>
                <span className="aw" aria-hidden="true">
                  <span>{w}</span>
                </span>
                {' '}
              </Fragment>
            ))}

          </h2>

          <p>
            Arya Agarbatti began with a simple idea: the scent of a home
            should calm it. We blend traditional Indian fragrances into
            sticks that burn evenly and smell like the thing they promise.
          </p>

          <p>
            No loud perfumes, no harsh smoke. Just rose, lavender, mogra
            and sandalwood, finished by hand and packed to reach you fresh.
          </p>

        </div>

      </div>

      {/* WHAT WE STAND FOR */}

      <div className="wrap">

        <ul className="about-values">

          {values.map((v) => (

            <li className={`val val-${v.c}`} key={v.t}>

              <div className="val-image">

                <img
                  src={v.image}
                  alt={v.alt}
                  loading="lazy"
                />

              </div>

              <h3>{v.t}</h3>

              <p>{v.d}</p>

            </li>

          ))}

        </ul>

      </div>

      {/* PRODUCT MARQUEE */}

      <div className="marquee" aria-hidden="true">

        <div className="mq-track">

          {[0, 1].map((k) => (

            <div className="mq-set" key={k}>

              {[...products, ...products].map((p, i) => (

                <span key={i}>
                  <i style={{ background: p.color }} />
                  {p.name}
                  <b>✦</b>
                </span>

              ))}

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}
