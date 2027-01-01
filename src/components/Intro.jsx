import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/*
  Brand intro: the 3-second canvas animation from "ARYA AGARBATTI – 3s Brand Intro.html",
  ported into React. When it ends, the curtain lifts and the website is revealed.
*/
export default function Intro({ onReveal, onDone }) {
  const wrap = useRef(null)
  const cv = useRef(null)
  const skipRef = useRef(() => {})
  const cb = useRef({ onReveal, onDone })
  cb.current = { onReveal, onDone }

  useEffect(() => {
    const x = cv.current.getContext('2d')
    const W = 1920, H = 1080, DUR = 3
    const TIP = { x: 1010, y: 340 }, BASE = { x: 800, y: 800 }
    let raf = 0, stopped = false, finished = false

    function rng(a) {
      return () => {
        a |= 0; a = (a + 0x6d2b79f5) | 0
        let t = Math.imul(a ^ (a >>> 15), 1 | a)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
      }
    }
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
    const lerp = (a, b, t) => a + (b - a) * t
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
    const sm = (a, b, t) => { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t) }

    let R, parts, sim, start
    function reset() {
      R = rng(7); parts = []; sim = -2
      while (sim < 0) step()
      start = performance.now()
    }
    function step() {
      const dt = 1 / 60
      sim += dt
      for (let i = 0; i < 2; i++)
        parts.push({ age: 0, life: 3.6 + R() * 1.2, s: R() * 6.28, x: TIP.x + (R() - 0.5) * 3, y: TIP.y, w: 0.6 + R() * 0.8 })
      for (const p of parts) {
        p.age += dt
        const a = p.age
        p.y -= (120 + a * 45) * dt
        p.x += (Math.sin(a * 2.1 + p.s) * (14 + a * 34) + Math.sin(a * 0.7 + p.s * 2) * 18 + 22) * dt * p.w
      }
      parts = parts.filter((p) => p.age < p.life)
    }

    function petal(px, py, rot, sz, c1, c2) {
      x.save(); x.translate(px, py); x.rotate(rot)
      const g = x.createLinearGradient(0, -sz, 0, sz)
      g.addColorStop(0, c1); g.addColorStop(1, c2)
      x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, sz * 0.55, sz, 0, 0, 6.283); x.fill(); x.restore()
    }

    function scene(t) {
      let g = x.createRadialGradient(780, 850, 10, 780, 850, 380)
      g.addColorStop(0, 'rgba(90,60,30,.35)'); g.addColorStop(1, 'rgba(90,60,30,0)')
      x.fillStyle = g; x.beginPath(); x.ellipse(780, 855, 380, 60, 0, 0, 6.283); x.fill()
      g = x.createLinearGradient(0, 770, 0, 860)
      g.addColorStop(0, '#e6c27a'); g.addColorStop(0.5, '#b98a3e'); g.addColorStop(1, '#6e4a1c')
      x.fillStyle = g; x.beginPath(); x.moveTo(500, 785)
      x.quadraticCurveTo(780, 760, 1070, 780); x.quadraticCurveTo(1010, 860, 780, 866); x.quadraticCurveTo(560, 860, 500, 785); x.fill()
      x.strokeStyle = 'rgba(255,235,180,.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(510, 787); x.quadraticCurveTo(780, 764, 1060, 782); x.stroke()
      const pr = rng(21), cols = [['#f4a6b8', '#d9728f'], ['#f7b14a', '#e07a1c'], ['#fff3e0', '#e9cfa0']]
      for (let i = 0; i < 16; i++) {
        const c = cols[i % 3], a = pr() * 6.28, px = 505 + pr() * 560, py = 830 + pr() * 70
        petal(px, py, a, 20 + pr() * 14, c[0], c[1])
      }
      x.save(); x.lineCap = 'round'
      x.strokeStyle = '#6b4423'; x.lineWidth = 7; x.beginPath(); x.moveTo(BASE.x, BASE.y); x.lineTo(TIP.x, TIP.y + 34); x.stroke()
      x.strokeStyle = 'rgba(255,220,160,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(BASE.x + 2, BASE.y); x.lineTo(TIP.x + 2, TIP.y + 34); x.stroke()
      x.strokeStyle = '#8a8580'; x.lineWidth = 7; x.beginPath(); x.moveTo(TIP.x - 6, TIP.y + 34); x.lineTo(TIP.x, TIP.y + 6); x.stroke()
      x.restore()
      for (const p of parts) {
        const k = p.age / p.life, r = 5 + p.age * p.age * 9 + p.age * 14
        const a = Math.min(1, p.age * 3) * (1 - k) * (1 - k) * 0.085
        const gg = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, r)
        gg.addColorStop(0, `rgba(125,112,104,${a})`); gg.addColorStop(1, 'rgba(125,112,104,0)')
        x.fillStyle = gg; x.beginPath(); x.arc(p.x, p.y, r, 0, 6.283); x.fill()
      }
      const f = 0.85 + 0.15 * Math.sin(t * 38) + 0.08 * Math.sin(t * 91)
      g = x.createRadialGradient(TIP.x, TIP.y + 2, 0, TIP.x, TIP.y + 2, 46 * f)
      g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(0.12, 'rgba(255,150,40,.95)')
      g.addColorStop(0.35, 'rgba(230,60,10,.5)'); g.addColorStop(1, 'rgba(200,40,0,0)')
      x.globalCompositeOperation = 'lighter'; x.fillStyle = g; x.beginPath(); x.arc(TIP.x, TIP.y + 2, 46 * f, 0, 6.283); x.fill()
      x.globalCompositeOperation = 'source-over'
      x.fillStyle = '#ff5a14'; x.beginPath(); x.ellipse(TIP.x, TIP.y + 4, 5.5, 8, 0.3, 0, 6.283); x.fill()
      x.fillStyle = '#ffd27a'; x.beginPath(); x.arc(TIP.x, TIP.y + 2, 2.6, 0, 6.283); x.fill()
    }

    function frame(t) {
      let g = x.createLinearGradient(0, 0, W, H)
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#ffffff'); g.addColorStop(1, '#ffffff')
      x.fillStyle = g; x.fillRect(0, 0, W, H)
      g = x.createRadialGradient(1700, -60, 0, 1700, -60, 1300)
      g.addColorStop(0, 'rgba(255,214,130,.55)'); g.addColorStop(1, 'rgba(255,214,130,0)')
      x.fillStyle = g; x.fillRect(0, 0, W, H)
      const b = rng(3); x.globalCompositeOperation = 'lighter'
      for (let i = 0; i < 14; i++) {
        const bx = b() * W, by = b() * H * 0.9, br = 30 + b() * 70
        const gg = x.createRadialGradient(bx, by, 0, bx, by, br)
        gg.addColorStop(0, 'rgba(255,225,160,.16)'); gg.addColorStop(1, 'rgba(255,225,160,0)')
        x.fillStyle = gg; x.beginPath(); x.arc(bx, by, br, 0, 6.283); x.fill()
      }
      x.globalCompositeOperation = 'source-over'
      const e = ease(clamp(t / 2.1)), z = lerp(7, 0.85, e), cx = lerp(TIP.x, 785, e), cy = lerp(TIP.y + 10, 347, e) // 785 = centre of the holder
      x.save(); x.translate(W / 2, H / 2); x.scale(z, z); x.translate(-cx, -cy); scene(t); x.restore()
      const ta = sm(1.8, 2.55, t), tg = sm(2.3, 2.9, t)
      if (ta > 0) {
        x.save(); x.textAlign = 'left'; x.textBaseline = 'middle'
        const name = 'ARYA AGARBATTI', sp = 30
        x.font = '500 118px "Cormorant Garamond",Georgia,serif'
        let wd = 0; for (const ch of name) wd += x.measureText(ch).width + sp
        wd -= sp
        let px = W / 2 - wd / 2
        const py = H * 0.18
        x.shadowColor = 'rgba(255,250,240,.9)'; x.shadowBlur = 30; x.globalAlpha = ta
        const gg = x.createLinearGradient(0, py - 60, 0, py + 60)
        gg.addColorStop(0, '#8a5e22'); gg.addColorStop(0.5, '#4a2e12'); gg.addColorStop(1, '#7a5320')
        x.fillStyle = gg
        for (const ch of name) { x.fillText(ch, px, py); px += x.measureText(ch).width + sp }
        x.shadowBlur = 0; x.globalAlpha = tg; x.strokeStyle = '#b98a3e'; x.lineWidth = 2
        const lw = 260 * tg
        x.beginPath(); x.moveTo(W / 2 - lw / 2, py + 82); x.lineTo(W / 2 + lw / 2, py + 82); x.stroke()
        x.font = 'italic 400 42px "Cormorant Garamond",Georgia,serif'
        const tag = 'The Fragrance of Peace', ts = 7
        let tw = 0; for (const ch of tag) tw += x.measureText(ch).width + ts
        tw -= ts
        px = W / 2 - tw / 2; x.fillStyle = '#5a3a1c'
        for (const ch of tag) { x.fillText(ch, px, py + 130); px += x.measureText(ch).width + ts }
        x.restore()
      }
      g = x.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05)
      g.addColorStop(0, 'rgba(60,35,10,0)'); g.addColorStop(1, 'rgba(60,35,10,.28)')
      x.fillStyle = g
      if (window.innerWidth > window.innerHeight) x.fillRect(0, 0, W, H) // no boxed edge on phones
      const fi = 1 - sm(0, 0.25, t)
      if (fi > 0) { x.fillStyle = `rgba(20,12,4,${fi})`; x.fillRect(0, 0, W, H) }
    }

    function curtain() {
      if (finished) return
      finished = true
      cancelAnimationFrame(raf)
      const tl = gsap.timeline()
      tl.call(() => cb.current.onReveal(), null, 0.4)
      tl.to(wrap.current, { yPercent: -100, duration: 1.15, ease: 'power4.inOut' }, 0)
      tl.call(() => cb.current.onDone())
    }
    skipRef.current = () => { stopped = true; curtain() }

    function loop() {
      if (stopped) return
      const t = Math.min(DUR, (performance.now() - start) / 1000)
      while (sim < t) step()
      frame(t)
      if (t < DUR) raf = requestAnimationFrame(loop)
      else gsap.delayedCall(0.35, curtain)
    }
    function play() { if (stopped) return; reset(); raf = requestAnimationFrame(loop) }

    const fontLoad = document.fonts
      ? Promise.race([
          Promise.all([
            document.fonts.load('500 118px "Cormorant Garamond"'),
            document.fonts.load('italic 400 42px "Cormorant Garamond"'),
          ]),
          new Promise((r) => setTimeout(r, 1500)),
        ])
      : Promise.resolve()
    fontLoad.then(play)

    return () => { stopped = true; cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="intro" ref={wrap} role="presentation">
      <canvas ref={cv} width="1920" height="1080" aria-hidden="true" />
      <button className="intro-skip" onClick={() => skipRef.current()}>Skip intro</button>
    </div>
  )
}
