import { useState } from 'react'
import { Link, useNavigate, useParams, Navigate } from 'react-router-dom'
import { products, variant, money, maxQty, stockText } from './store'
import { Grid, Price, Heart } from './parts'
import { Stepper } from '../SelectionPanel'

export default function Product(card) {
  const { id } = useParams()
  const go = useNavigate()
  const p = products.find((x) => x.id === id)
  const [pack, setPack] = useState(p?.packs?.[0].label)
  const [qty, setQty] = useState(1)
  const [shot, setShot] = useState(0)
  if (!p) return <Navigate to="/" replace />
  const v = variant(p, pack)
  // three from the same fragrance plus one from another, so the row is always full
  const same = products.filter((x) => x.cat.id === p.cat.id && x.id !== p.id)
  const others = products.filter((x) => x.cat.id !== p.cat.id)
  const related = [...same, ...others].slice(0, 4)
  const shots = [p.img, ...(p.images || [])]
  const max = maxQty(v)
  const out = !max
  const specs = [['Fragrance', p.cat.name], ['Character', p.notes], ['When to light it', p.use], ['Net weight', v.weight], ['Stick count', v.sticks], ['Burning time', v.burnTime], ['Ingredients', v.ingredients]].filter(([, x]) => x)
  return (
    <div className="sh-wrap sh-page" style={{ '--c': p.cat.color, '--t': p.cat.tint }}>
      <p><Link to="/">Back to collection</Link></p>
      <div className="sh-two">
        <div>
          <span className="sh-pic sh-big"><img src={shots[shot]} alt={`${p.name} packet`} /></span>
          {shots.length > 1 && <div className="sh-thumbs">{shots.map((s, i) => <button key={s} aria-label={`Image ${i + 1}`} aria-pressed={i === shot} onClick={() => setShot(i)}><img src={s} alt="" /></button>)}</div>}
        </div>
        <div>
          <h1>{p.name} <Heart p={p} wish={card.wish} toggle={card.toggle} /></h1>
          <p>{p.about}</p>
          <Price v={v} />
          {v.mrp > v.price && <p className="sh-save">You save {money(v.mrp - v.price)}</p>}
          {v.stock !== undefined && <p className={`sh-stock ${max <= 10 ? 'is-low' : ''}`} role="status">{stockText(v)}</p>}
          {p.packs && <div className="sh-chips">{p.packs.map((k) => <button key={k.label} aria-pressed={k.label === pack} onClick={() => setPack(k.label)}>{k.label}</button>)}</div>}
          <div className="sh-buy">
            <Stepper name={p.name} qty={Math.min(qty, max || 1)} setQty={setQty} max={max} />
            <button className="sh-btn" disabled={out} onClick={() => card.add(p, pack, Math.min(qty, max))}>Add to cart</button>
            <button className="sh-btn sh-alt" disabled={out} onClick={() => { card.add(p, pack, Math.min(qty, max)); go('/checkout') }}>Buy now</button>
          </div>
          <dl>{specs.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
        </div>
      </div>
      <div className="sh-info">
        <section>
          <h3>About this fragrance</h3>
          <p>{p.about} {p.cat.line}</p>
        </section>
        <section>
          <h3>How to use</h3>
          <p>Light the tip, let the flame catch for a few seconds, then gently put it out. Stand the stick in a holder that catches the ash.</p>
        </section>
        <section>
          <h3>Storage and safety</h3>
          <p>Keep the packet dry and out of direct sun. Burn in a ventilated room, away from curtains, children and pets, and never leave it unattended.</p>
        </section>
      </div>
      <h2>You may also like</h2>
      <Grid items={related} {...card} />
    </div>
  )
}
