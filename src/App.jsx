import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initSmoothScroll, destroySmoothScroll, getLenis, prefersReducedMotion } from './lib/scroll'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Collection from './components/Collection'
import Art from './components/Art'
import Heritage from './components/Heritage'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const skipIntro = prefersReducedMotion()
  const [introDone, setIntroDone] = useState(skipIntro)
  const [ready, setReady] = useState(skipIntro)

  useEffect(() => {
    const lenis = initSmoothScroll()
    if (!skipIntro && lenis) lenis.stop()
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      destroySmoothScroll()
    }
  }, [skipIntro])

  const reveal = () => {
    setReady(true)
    getLenis()?.start()
  }

  return (
    <>
      {!introDone && <Intro onReveal={reveal} onDone={() => setIntroDone(true)} />}
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Collection />
        <Art />
        <Heritage />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
