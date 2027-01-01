import { useEffect, useState } from 'react'
import { categories } from '../data'
import { details } from '../details'

export const products = categories.flatMap((c) => c.items.map((p) => ({ ...p, cat: c, ...details[p.id] })))
export const variant = (p, label) => ({ ...p, ...(p.packs?.find((k) => k.label === label) || p.packs?.[0]) })
export const money = (n) => `₹${n.toLocaleString('en-IN')}`
export const off = (v) => (v.mrp > v.price ? Math.round((1 - v.price / v.mrp) * 100) : 0)

// stock is a count; leave it out if you don't track it
export const maxQty = (v) => (v.stock === false ? 0 : typeof v.stock === 'number' ? Math.min(v.stock, 99) : 99)
export const stockText = (v) => (v.stock === undefined ? '' : maxQty(v) === 0 ? 'Out of stock' : typeof v.stock !== 'number' ? 'In stock' : v.stock <= 10 ? `Only ${v.stock} left` : `In stock (${v.stock} packs)`)

export function useStored(key, initial) {
  const [value, set] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked */ } }, [key, value])
  return [value, set]
}

// cart is { "productId|pack": qty }
export const lines = (cart) => Object.entries(cart).flatMap(([key, qty]) => {
  const [id, pack] = key.split('|')
  const p = products.find((x) => x.id === id)
  if (!p || (pack && !p.packs?.some((k) => k.label === pack))) return []
  const v = variant(p, pack)
  return maxQty(v) ? [{ ...v, key, pack, qty: Math.min(qty, maxQty(v)) }] : []
})

export function totals(items) {
  if (!items.length || !items.every((i) => i.price > 0)) return null
  const sum = (f) => items.reduce((n, i) => n + f(i) * i.qty, 0)
  const subtotal = sum((i) => Math.max(i.mrp || 0, i.price))
  const total = sum((i) => i.price)
  return { subtotal, total, discount: subtotal - total }
}
