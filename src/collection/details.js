// SAMPLE PRICES for preview only. Replace with your real prices, then set SAMPLE_PRICES to false.
// Optional per product: stock, rank, added, weight, sticks, burnTime, ingredients, images, packs
export const SAMPLE_PRICES = true

const sample = { Classic: [60, 49], Gold: [90, 72], Bliss: [75, 60], Royale: [110, 88], Mist: [65, 52], Dreams: [85, 68], Essence: [100, 85], Divine: [95, 76], Serenity: [120, 96] }

export const details = Object.fromEntries(['rose-classic', 'rose-gold', 'rose-bliss', 'rose-royale', 'lavender-mist', 'lavender-bliss', 'lavender-dreams', 'lavender-essence', 'mogra-classic', 'mogra-divine', 'mogra-royale', 'mogra-bliss', 'sandalwood-classic', 'sandalwood-gold', 'sandalwood-divine', 'sandalwood-serenity'].map((id) => {
  const name = id.split('-')[1]
  const [mrp, price] = sample[name[0].toUpperCase() + name.slice(1)]
  // SAMPLE stock and pack details: replace with real figures before publishing
  const stock = { 'rose-royale': 6, 'mogra-divine': 0 }[id] ?? 40
  return [id, { mrp, price, stock, weight: '50 g', sticks: '40 sticks', burnTime: 'About 40 minutes per stick' }]
}))
