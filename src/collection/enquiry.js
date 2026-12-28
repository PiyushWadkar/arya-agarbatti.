const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT
const ADMIN = '919096524142'

export const fields = [
  ['name', 'Full name', 80, (v) => /^[\p{L}\p{M} .'-]{2,}$/u.test(v), 'Enter your full name.', 'name'],
  ['phone', 'Mobile number', 10, (v) => /^[6-9]\d{9}$/.test(v), 'Enter a 10-digit Indian mobile number.', 'tel-national'],
  ['address', 'Full address', 300, (v) => v.length >= 10, 'Enter house, street and area (at least 10 characters).', 'street-address'],
  ['city', 'City', 60, (v) => v.length >= 2, 'Enter your city.', 'address-level2'],
  ['state', 'State', 60, (v) => v.length >= 2, 'Enter your state.', 'address-level1'],
  ['pin', 'PIN code', 6, (v) => /^[1-9]\d{5}$/.test(v), 'Enter a 6-digit PIN code.', 'postal-code'],
]

export const validate = (d) => Object.fromEntries(fields.filter(([k, , , ok]) => !ok((d[k] || '').trim())).map(([k, , , , msg]) => [k, msg]))

export const newReference = () => `ARYA-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase()}`

export const chatLink = (ref, c, items) => ADMIN && `https://wa.me/${ADMIN}?text=${encodeURIComponent(
  `New enquiry ${ref}\nName: ${c.name}\nPhone: ${c.phone}\nAddress: ${c.address}, ${c.city}, ${c.state} ${c.pin}\nProducts:\n${items.map((i) => `- ${i.name} x ${i.qty}`).join('\n')}`)}`

export const isConfigured = Boolean(ENDPOINT)

// Resolves only when the server confirms the row was saved.
export async function sendEnquiry(payload) {
  if (!ENDPOINT) throw new Error('Endpoint not configured')
  // text/plain avoids a CORS preflight, which Apps Script cannot answer
  const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(30000) })
  const data = await res.json()
  if (!data.saved) throw new Error(data.error || 'Not saved')
  return data
}
