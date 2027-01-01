import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Stepper } from '../SelectionPanel'
import { fields, validate, newReference, chatLink } from '../enquiry'
import { SAMPLE_PRICES } from '../details'
import { products, lines, totals, money, maxQty } from './store'
import { Grid } from './parts'

const label = (i) => (i.pack ? `${i.name} (${i.pack})` : i.name)

function Summary({ items, setQty, children }) {
  const t = totals(items)
  return (
    <>
      <ul className="sh-lines">{items.map((i) => (
        <li key={i.key}>
          <img src={i.img} alt="" />
          <div><b>{label(i)}</b>{i.price > 0 && <p>{money(i.price)} × {i.qty} = {money(i.price * i.qty)}</p>}</div>
          {setQty ? <><Stepper name={i.name} qty={i.qty} max={maxQty(i)} setQty={(n) => setQty(i.key, n)} /><button className="sh-link" onClick={() => setQty(i.key, 0)}>Remove</button></> : <span>× {i.qty}</span>}
        </li>
      ))}</ul>
      <aside className="sh-summary">
      <h3>Price details</h3>
      {t ? (
        <dl className="sh-total">
          <div><dt>Subtotal</dt><dd>{money(t.subtotal)}</dd></div>
          <div><dt>Discount</dt><dd>−{money(t.discount)}</dd></div>
          <div><dt><b>Total</b></dt><dd><b>{money(t.total)}</b></dd></div>
        </dl>
      ) : <p>Arya will share prices on WhatsApp.</p>}
      <p><small>Delivery charges, if any, are confirmed on WhatsApp.</small></p>
      {children}
      </aside>
    </>
  )
}

export default function Order({ cart, setQty, clear, checkout, ...card }) {
  const [data, setData] = useState({})
  const [errors, setErrors] = useState({})
  const [link, setLink] = useState('')
  const items = lines(cart)
  // one suggestion per fragrance, skipping what is already in the cart
  const inCart = items.map((i) => i.id)
  const picks = [...new Set(products.map((p) => p.cat.id))].map((c) => products.find((p) => p.cat.id === c && !inCart.includes(p.id))).filter(Boolean)
  const more = <><h2>You may also like</h2><Grid items={picks} {...card} /></>
  if (!items.length) return <div className="sh-wrap sh-page"><div className="sh-empty"><h1>Your cart is empty</h1><Link className="sh-btn" to="/">Browse fragrances</Link></div>{more}</div>

  const submit = (e) => {
    e.preventDefault()
    const c = Object.fromEntries(fields.map(([k]) => [k, (data[k] || '').trim()]))
    const found = validate(c)
    setErrors(found)
    if (Object.keys(found).length) return e.target.elements[Object.keys(found)[0]]?.focus()
    const t = totals(items)
    const rows = items.map((i) => ({ name: label(i), qty: t ? `${i.qty} = ${money(i.price * i.qty)}` : i.qty }))
    let url = chatLink(newReference(), c, rows)
    if (t) url += encodeURIComponent(`\nSubtotal: ${money(t.subtotal)}\nDiscount: ${money(t.discount)}\nTotal: ${money(t.total)}`)
    if (SAMPLE_PRICES) url += encodeURIComponent('\n(Sample prices, not final)')
    setLink(url)
    window.location.assign(url)
  }

  return (
    <div className="sh-wrap sh-page">
      <h1>{checkout ? 'Checkout' : 'Your cart'}</h1>
      <div className="sh-order">
        {checkout && (
          <form noValidate onSubmit={submit}>
            {fields.map(([k, text, max, , , auto]) => {
              const Tag = k === 'address' ? 'textarea' : 'input'
              const num = k === 'phone' || k === 'pin'
              return (
                <label key={k}>{text}
                  <Tag name={k} maxLength={max} autoComplete={auto} inputMode={num ? 'numeric' : undefined} aria-invalid={!!errors[k]} value={data[k] || ''}
                    onChange={(e) => { setLink(''); setData({ ...data, [k]: num ? e.target.value.replace(/\D/g, '') : e.target.value }) }} />
                  {errors[k] && <em role="alert">{errors[k]}</em>}
                </label>
              )
            })}
            <button className="sh-btn">Confirm order on WhatsApp</button>
            {link && <p role="status">Press Send in WhatsApp. Your order is confirmed only when Arya replies. <a href={link}>Open WhatsApp again</a> <button type="button" className="sh-link" onClick={clear}>I have sent it, empty my cart</button></p>}
          </form>
        )}
        <div style={{ display: checkout ? "block" : "contents" }}><Summary items={items} setQty={checkout ? null : setQty}>{!checkout && <Link className="sh-btn" to="/checkout">Go to checkout</Link>}</Summary></div>
      </div>
      {!checkout && more}
    </div>
  )
}
