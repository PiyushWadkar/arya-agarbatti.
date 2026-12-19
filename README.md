# Arya Agarbatti: React + GSAP website (UI only)

White, premium, 3D-animated home page.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Add your hero video
Put the file at `public/videos/hero.mp4` (optional `hero.webm`).
Until it exists, the hero shows `public/images/hero-poster.jpg`. Nothing else to change.

## Structure
- `src/components/Intro.jsx`   your 3s canvas brand intro, ported to React; curtain lifts into the site
- `src/components/Navbar.jsx`  hide-on-scroll nav + animated mobile menu
- `src/components/Hero.jsx`    video hero, pointer-driven 3D tilt, word-by-word 3D headline
- `src/components/About.jsx`   3D-tilting image frame with scroll depth
- `src/components/Collection.jsx` 3D carousel fan + real CSS 3D carton (`Box3D.jsx`)
- `src/components/Art.jsx`     pinned scroll: carton makes one full turn per fragrance, notes and tint change
- `src/components/Heritage.jsx` pinned horizontal scroll, photos rotate in 3D (stacked on mobile)
- `src/components/Contact.jsx` enquiry form (UI only, no backend)
- `src/data/products.js`       the four fragrances: edit names, colours, notes here
- `src/styles.css`             all styling and design tokens (`:root`)

Smooth scrolling uses Lenis; reduced-motion users skip the intro and smooth scroll.
Copy, email, phone and social links are placeholders. Replace them before launch.
