const make = (id, name, color, tint, line, items) => ({
  id, name, color, tint, line,
  items: items.map(([n, about]) => ({ name: `${name} ${n}`, about, img: `/images/collection/${id}-${n.toLowerCase()}.webp` })),
})

export const categories = [
  make('rose', 'Rose', '#8c1f35', '#fbecef', 'Soft, petal-sweet fragrance for prayer and quiet evenings.', [
    ['Classic', 'The familiar rose, gentle and true, for everyday prayer.'],
    ['Gold', 'A warmer, richer rose for festive mornings.'],
    ['Bliss', 'Light and airy, like petals in cool water.'],
    ['Royale', 'Deep velvet rose for special gatherings.'],
  ]),
  make('lavender', 'Lavender', '#533289', '#f1ecfa', 'A cool herbal calm that settles a busy room.', [
    ['Mist', 'A soft, cool veil for slow mornings.'],
    ['Bliss', 'Sweet herbal notes that lighten the mood.'],
    ['Dreams', 'Mellow and restful, made for the end of the day.'],
    ['Essence', 'Clean, clear lavender for study and work.'],
  ]),
  make('mogra', 'Mogra', '#155a32', '#ebf5ee', 'The creamy jasmine of an Indian summer night.', [
    ['Classic', 'Fresh mogra, as if just strung into a garland.'],
    ['Divine', 'A serene floral for the altar and morning aarti.'],
    ['Royale', 'Full and lavish, for celebrations at home.'],
    ['Bliss', 'A tender, lighter bloom for open evenings.'],
  ]),
  make('sandalwood', 'Sandalwood', '#6e2f17', '#f8eee4', 'Smooth, grounded warmth for meditation and still rooms.', [
    ['Classic', 'The timeless temple sandal, calm and steady.'],
    ['Gold', 'Golden warmth with a soft, resinous finish.'],
    ['Divine', 'A quiet, sacred woodiness for worship.'],
    ['Serenity', 'Gentle and creamy, to help a room slow down.'],
  ]),
]
