const make = (id, name, color, tint, line, items) => ({
  id, name, color, tint, line,
  items: items.map(([n, notes, about, use]) => ({ id: `${id}-${n.toLowerCase()}`, name: `${name} ${n}`, notes, about, use, img: `/images/collection/${id}-${n.toLowerCase()}.webp` })),
})

export const categories = [
  make('rose', 'Rose', '#8c1f35', '#fbecef', 'Soft, petal-sweet fragrance for prayer and quiet evenings.', [
    ['Classic', 'Damask rose, green stem, light musk', 'The familiar rose of a household shrine, gentle and true.', 'Light one during daily morning prayer.'],
    ['Gold', 'Honeyed rose, saffron, warm amber', 'A richer rose with a glowing, spiced sweetness.', 'Good for festival mornings and welcoming guests.'],
    ['Bliss', 'Fresh petals, dew, watery greens', 'Airy and bright, like petals floating in cool water.', 'Refreshes a living room after an afternoon clean.'],
    ['Royale', 'Velvet rose, plum, deep woods', 'A dense, dark bloom that lingers with presence.', 'Save it for dinners and family gatherings.'],
  ]),
  make('lavender', 'Lavender', '#533289', '#f1ecfa', 'A cool herbal calm that settles a busy room.', [
    ['Mist', 'Lavender water, mint leaf, white tea', 'A sheer, cool veil that barely announces itself.', 'Suits slow mornings beside an open window.'],
    ['Bliss', 'Lavender blossom, vanilla, sweet herbs', 'Rounded and sweet, with a soft comforting side.', 'Enjoy it while reading or having evening tea.'],
    ['Dreams', 'Lavender, chamomile, powdery musk', 'Mellow and hushed, with a pillow-soft finish.', 'Burn it while winding down, and let it finish before you sleep.'],
    ['Essence', 'French lavender, rosemary, sage', 'Crisp and herbal, the most clear-headed of the four.', 'Keep it by the desk for study or work.'],
  ]),
  make('mogra', 'Mogra', '#155a32', '#ebf5ee', 'The creamy jasmine of an Indian summer night.', [
    ['Classic', 'Fresh mogra buds, jasmine leaf', 'Smells like a gajra strung only moments ago.', 'An everyday choice for the entrance or courtyard.'],
    ['Divine', 'Mogra, tulsi, soft camphor', 'A clean, devotional floral with a cool lift.', 'Made for morning and evening aarti.'],
    ['Royale', 'Full mogra, tuberose, sandal', 'Lavish and heady, filling a large room.', 'Choose it for weddings and housewarmings at home.'],
    ['Bliss', 'Young jasmine, citrus blossom, rain', 'A light, playful bloom with a rainy-day freshness.', 'Try it on the balcony on open evenings.'],
  ]),
  make('sandalwood', 'Sandalwood', '#6e2f17', '#f8eee4', 'Smooth, grounded warmth for meditation and still rooms.', [
    ['Classic', 'Temple sandal, cedar, dry earth', 'The timeless sandal paste scent, steady and plain-spoken.', 'For daily puja and temple corners.'],
    ['Gold', 'Sandalwood, benzoin resin, honey', 'Warm and glowing, with a sweet resinous finish.', 'Brightens a festive hall or shop at opening time.'],
    ['Divine', 'Sandalwood, loban, soft spice', 'Smoky and solemn, with a sacred depth.', 'For havan days, readings and quiet worship.'],
    ['Serenity', 'Creamy sandal, vetiver, milk musk', 'The softest sandal here, smooth and unhurried.', 'Pairs with meditation or yoga practice.'],
  ]),
]

export const allProducts = categories.flatMap((c) => c.items)
