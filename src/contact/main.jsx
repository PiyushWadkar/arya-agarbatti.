import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Contact from '../components/Contact'
import { initSmoothScroll, destroySmoothScroll, scrollToY } from '../lib/scroll'
import '../styles.css'
import './contact.css'

function ContactPage() {
  useEffect(() => { initSmoothScroll(); return destroySmoothScroll }, [])
  // Shared Navbar/Footer links point at home sections, so leave this page for them.
  const leave = (e) => {
    const hash = e.target.closest('a')?.getAttribute('href')
    if (!hash?.startsWith('#')) return
    e.preventDefault(); e.stopPropagation()
    if (hash === '#contact' || hash === '#top') scrollToY(0)
    else window.location.assign(hash === '#about' ? '/about.html' : '/' + hash)
  }
  return (
    <div onClickCapture={leave}>
      <Navbar ready />
      <main><Contact /></main>
      <Footer />
    </div>
  )
}
createRoot(document.getElementById('root')).render(<ContactPage />)
