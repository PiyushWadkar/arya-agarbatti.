
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { getLenis, prefersReducedMotion } from '../lib/scroll'
import { fields, validate, newReference, chatLink } from './enquiry'

export function Stepper({ name, qty, setQty, max = 99 }) {
  return (
    <span className="gl-step">
      <button type="button" aria-label={`Decrease ${name}`} disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
      <output aria-live="polite">{qty}</output>
      <button type="button" aria-label={`Increase ${name}`} disabled={qty >= max} onClick={() => setQty(qty + 1)}>+</button>
    </span>
  )
}

export default function SelectionPanel({ open, onClose, items, setQty }) {
  const dialog = useRef(null)
  const sent = useRef({})
  const [step, setStep] = useState('list')
  const [data, setData] = useState({})
  const [errors, setErrors] = useState({})
  const time = prefersReducedMotion() ? 0 : 0.5

  useEffect(() => {
    const d = dialog.current
    if (!open || d.open) return

    d.showModal()
    getLenis()?.stop()

    gsap.fromTo(
      d,
      { xPercent: 100 },
      { xPercent: 0, duration: time, ease: 'power4.out' }
    )
  }, [open])

  const close = () => gsap.to(dialog.current, {
    xPercent: 100,
    duration: time * 0.7,
    ease: 'power3.in',
    onComplete: () => {
      dialog.current.close()
      getLenis()?.start()
      onClose()
      setStep('list')
    },
  })

  const submit = (e) => {
    e.preventDefault()

    const c = Object.fromEntries(
      fields.map(([k]) => [k, (data[k] || '').trim()])
    )

    const found = validate(c)

    if (!data.consent) {
      found.consent = 'Please agree so we can contact you.'
    }

    setErrors(found)

    if (Object.keys(found).length) {
      e.target.elements[Object.keys(found)[0]]?.focus()
      return
    }

    const list = items.map(({ id, name, qty }) => ({
      id,
      name,
      qty,
    }))

    const key = JSON.stringify([c, list])
    const reference = sent.current[key] ||= newReference()

    const link = chatLink(reference, c, list)

    if (!link) {
      alert('WhatsApp number is not configured. Please contact the Arya team.')
      return
    }

    // Open WhatsApp directly when Submit Enquiry is clicked.
    window.location.assign(link)
  }

  const input = (name, value) => {
    setData((d) => ({ ...d, [name]: value }))
  }

  return (
    <dialog
      ref={dialog}
      className="gl-panel"
      aria-label="Your selection"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className="gl-sheet">
        <header>
          <h2>
            {step === 'form' ? 'Your details' : 'Your selection'}
          </h2>

          <button type="button" aria-label="Close panel" onClick={close}>
            ×
          </button>
        </header>

        {step === 'list' && (
          items.length ? (
            <>
              <ul>
                {items.map((p) => (
                  <li key={p.id}>
                    <img src={p.img} alt="" />

                    <div>
                      <strong>{p.name}</strong>

                      <Stepper
                        name={p.name}
                        qty={p.qty}
                        setQty={(n) => setQty(p.id, n)}
                      />
                    </div>

                    <button
                      type="button"
                      className="gl-link"
                      onClick={() => setQty(p.id, 0)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="gl-main"
                onClick={() => setStep('form')}
              >
                Confirm selection
              </button>
            </>
          ) : (
            <p>Nothing selected yet. Close this panel and add a fragrance.</p>
          )
        )}

        {step === 'form' && (
          <form noValidate onSubmit={submit}>
            {fields.map(([k, label, max, , , auto]) => {
              const Tag = k === 'address' ? 'textarea' : 'input'
              const numeric = k === 'phone' || k === 'pin'

              return (
                <label key={k}>
                  {label}

                  <Tag
                    name={k}
                    maxLength={max}
                    autoComplete={auto}
                    inputMode={numeric ? 'numeric' : undefined}
                    rows={k === 'address' ? 3 : undefined}
                    value={data[k] || ''}
                    aria-invalid={!!errors[k]}
                    onChange={(e) =>
                      input(
                        k,
                        numeric
                          ? e.target.value.replace(/\D/g, '')
                          : e.target.value
                      )
                    }
                  />

                  {errors[k] && <em role="alert">{errors[k]}</em>}
                </label>
              )
            })}

            <input
              className="gl-trap"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              onChange={(e) => input('website', e.target.value)}
            />

            <label className="gl-check">
              <input
                type="checkbox"
                name="consent"
                checked={!!data.consent}
                onChange={(e) => input('consent', e.target.checked)}
              />

              <span>
                Arya may contact me about this enquiry, including on WhatsApp.
              </span>
            </label>

            {errors.consent && (
              <em role="alert">{errors.consent}</em>
            )}

            <button className="gl-main" disabled={!items.length}>
              Submit Enquiry
            </button>

            <button
              type="button"
              className="gl-link"
              onClick={() => setStep('list')}
            >
              Edit selection
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}
