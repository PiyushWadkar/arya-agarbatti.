# ARYA AGARBATTI — brand showcase website
React + Vite + React Router + GSAP/ScrollTrigger. Not an e-commerce site: no cart, prices or payments.

```
npm install
npm run dev      # local
npm run build    # production build in dist/
```
Pages: Home `/`, About `/about`, Collection `/collection`, Experience `/experience`, Gallery `/gallery`, Contact `/contact`.
Hosting: serve `dist/` with a single-page-app fallback (all routes -> index.html).

## Edit your content
- `src/content.js` — phone, email, address, hours, WhatsApp number, social links, nav (all placeholders).
- `src/data.js` — fragrance names, notes, descriptions, gallery images. Fragrance names are assigned by box colour.
- Anything marked **[Placeholder]** on the site needs your real information (story, process, certifications, pack size, burn time).
- `src/assets/images/` — box/scene photos and gallery frames (Gallery frames come from your intro and hero video). Replace with real photography.
- `src/assets/videos/arya-hero.mp4` — hero video.
- Contact form opens the visitor's email app (mailto) — there is no backend.
