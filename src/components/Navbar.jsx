
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { getLenis, scrollToId } from '../lib/scroll'

const links = [
  { id: 'about', label: 'About' },
  { id: 'collection', label: 'Collection' },
  { id: 'fragrance', label: 'The art of fragrance' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ ready, variant = 'home' }) {
  const bar = useRef(null)
  const menu = useRef(null)

  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    gsap.set(bar.current, {
      yPercent: -120,
      opacity: 0
    })
  }, [])

  useEffect(() => {
    if (!ready) return

    gsap.to(bar.current, {
      yPercent: 0,
      opacity: 1,
      duration: 1.1,
      ease: 'power3.out',
      delay: 0.5
    })
  }, [ready])

  useEffect(() => {
    let last = window.scrollY

    const onScroll = () => {
      const y = window.scrollY

      setSolid(y > 40)

      if (!open) {
        setHidden(y > last && y > 400)
      }

      last = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    const el = menu.current

    if (open) {
      getLenis()?.stop()

      gsap.set(el, { display: 'flex' })

      gsap.fromTo(
        el,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.8,
          ease: 'power4.inOut'
        }
      )

      gsap.fromTo(
        '.menu-link',
        { y: 50, opacity: 0, rotationX: -50 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.07,
          delay: 0.3,
          ease: 'power3.out'
        }
      )
    } else {
      getLenis()?.start()

      gsap.to(el, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.6,
        ease: 'power3.inOut',
        onComplete: () => gsap.set(el, { display: 'none' })
      })
    }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()

    if (id === 'about') {
      setOpen(false)
      return window.location.assign('/about.html')
    }

    setOpen(false)
    setTimeout(() => scrollToId(id), open ? 450 : 0)
  }

  return (
    <>
      <header
  ref={bar}
className={`nav ${variant === 'about' ? 'nav-about' : ''} ${solid ? 'is-solid' : ''} ${hidden ? 'is-hidden' : ''}`}
>
        <a
          href="#top"
          className="brand"
          onClick={go('top')}
          aria-label="Arya Agarbatti home"
        >
          <span className="brand-main">Arya</span>
          <span className="brand-sub">Agarbatti</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={go(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="btn btn-dark nav-cta"
          onClick={go('contact')}
        >
          Business enquiries
        </a>

        <button
          className={`burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>

      <div className="menu" ref={menu} style={{ display: 'none' }}>
        <nav aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.id}
              className="menu-link"
              href={`#${link.id}`}
              onClick={go(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="menu-foot">The Fragrance of Peace</p>
      </div>
    </>
  )
}
