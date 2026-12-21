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
  const el = document.getElementById(id)
  if (!el) return
  const target = el.closest('.pin-spacer') || el
  const y = target.getBoundingClientRect().top + window.scrollY
  scrollToY(id === 'top' ? 0 : y)
}
