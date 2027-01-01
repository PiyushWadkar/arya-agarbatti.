import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { HashRouter } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Gallery from './Gallery'
import { initSmoothScroll, destroySmoothScroll, scrollToY } from '../lib/scroll'
import '../styles.css'

function CollectionPage() {
  useEffect(() => { initSmoothScroll(); return destroySmoothScroll }, [])
  // Shared Navbar/Footer links point at home sections, so leave this page for them.
  const leave = (e) => {
    const hash = e.target.closest('a')?.getAttribute('href')
    if (!hash?.startsWith('#') || hash === '#contact' || hash.startsWith('#/')) return
    e.preventDefault(); e.stopPropagation()
    if (hash === '#collection') { window.location.hash = '/'; scrollToY(0) }
    else window.location.assign(hash === '#about' ? '/about.html' : '/' + hash)
  }
  return (
    <div onClickCapture={leave}>
      <Navbar ready />
      <main><HashRouter><Gallery /></HashRouter></main>
      <Footer />
    </div>
  )
}
createRoot(document.getElementById('root')).render(<CollectionPage />)
