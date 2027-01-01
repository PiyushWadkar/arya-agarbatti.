import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let lenis = null
let tick = null

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initSmoothScroll() {
  if (prefersReducedMotion()) return null
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function destroySmoothScroll() {
  if (tick) gsap.ticker.remove(tick)
  if (lenis) lenis.destroy()
  lenis = null
  tick = null
}

export const getLenis = () => lenis

export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else window.scrollTo({ top: y, behavior: 'smooth' })
}

// Pinned sections live inside a pin-spacer; measure the spacer so the target is right from any scroll position.
export function scrollToId(id) {
  if (id === 'collection' && !document.getElementById(id)) return window.location.assign('/collection.html')
  const el = document.getElementById(id)
  if (!el) return
  const target = el.closest('.pin-spacer') || el
  const y = target.getBoundingClientRect().top + window.scrollY
  scrollToY(id === 'top' ? 0 : y)
}

// Contact lives on its own page (/contact.html). Send "contact" links there when this page has no #contact section.
if (typeof window !== 'undefined') {
  const goContact = () => window.location.replace('/contact.html')
  if (window.location.pathname === '/' && window.location.hash === '#contact') goContact()
  window.addEventListener('click', (e) => {
    const el = e.target.closest?.('a[href="#contact"], .heritage .btn-dark, .collection .btn-gold')
    if (el && !document.getElementById('contact')) { e.preventDefault(); e.stopPropagation(); window.location.assign('/contact.html') }
  }, true)
}

// The Navbar's Collection link opens the separate Collection page. Other Home buttons still scroll as before.
if (typeof window !== 'undefined') {
  window.addEventListener('click', (e) => {
    const link = e.target.closest?.('.nav-links a[href="#collection"], .menu a[href="#collection"]')
    if (link && window.location.pathname !== '/collection.html') { e.preventDefault(); e.stopPropagation(); window.location.assign('/collection.html') }
  }, true)
}

if (typeof window !== 'undefined' && window.location.pathname === '/' && window.location.hash === '#collection') window.location.replace('/collection.html')
