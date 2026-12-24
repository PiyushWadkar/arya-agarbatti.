import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { products } from '../data/products'
import '../styles.css'
import './showcase.css'

const counts = { rose: 21, lavender: 16, mogra: 14, sandalwood: 12 }

function Showcase() {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  // Scroll position drives the layered movement: --p is each scene's offset from centre.
  const onScroll = () => {
    const el = track.current
    const at = el.scrollLeft / el.clientWidth
    ;[...el.children].forEach((c, i) => c.style.setProperty('--p', Math.max(-1, Math.min(1, i - at)).toFixed(3)))
    setActive(Math.round(at))
  }
  const go = (i) => {
    const el = track.current
    el.scrollTo({ left: Math.max(0, Math.min(products.length - 1, i)) * el.clientWidth, behavior: 'smooth' })
  }
  useEffect(onScroll, [])

  const leave = (e) => {
    const hash = e.target.closest('a')?.getAttribute('href')
    if (!hash?.startsWith('#')) return
    e.preventDefault(); e.stopPropagation()
    window.location.assign(hash === '#about' ? '/about.html' : '/' + hash)
  }

  return (
    <div onClickCapture={leave}>
      <Navbar ready />
      <main className="sc">
        <h1 className="sc-sr">Arya fragrances</h1>
        <div className="sc-track" ref={track} onScroll={onScroll} tabIndex={0} aria-label="Fragrance stories, scroll sideways">
          {products.map((f, i) => (
            <section key={f.id} className={`sc-scene sc-${f.id}${i === active ? ' on' : ''}`} style={{ '--c': f.color, '--t': f.tint }}>
              <h2 className="sc-name">{f.name}</h2>
              <ol className="sc-notes">
                {Object.entries(f.notes).map(([k, v]) => <li key={k}><b>{k} note</b>{v}</li>)}
              </ol>
              <div className="sc-art">
                <div className="sc-fx" aria-hidden="true">
                  {Array.from({ length: counts[f.id] }, (_, n) => <i key={n} style={{ '--i': n }} />)}
                </div>
                <img className="sc-box" src={f.box} alt={`${f.name} incense sticks pack`} />
              </div>
              <div className="sc-text">
                <h3>{f.tagline}</h3>
                <p>{f.about}</p>
                <a className="btn btn-dark" href="/contact.html">Enquire</a>
              </div>
            </section>
          ))}
        </div>
        <nav className="sc-rail" aria-label="Choose a fragrance">
          <button onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous">←</button>
          {products.map((f, i) => (
            <button key={f.id} style={{ '--c': f.color }} aria-current={i === active} onClick={() => go(i)}>{f.name}</button>
          ))}
          <button onClick={() => go(active + 1)} disabled={active === products.length - 1} aria-label="Next">→</button>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
createRoot(document.getElementById('root')).render(<Showcase />)
