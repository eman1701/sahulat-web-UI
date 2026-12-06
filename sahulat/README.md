# Sahulat – Home Services UI (FemHack 2026)
Landing, provider listing (filter by category/area/search), provider profile modal, validated booking form, My Bookings (localStorage), responsive at 375/768/1280, Urdu/English toggle.

## Run
Open `index.html`, or serve the folder: `npx serve .` (needed if you add `providers.json` so `fetch` works).
Put the official `providers.json` next to `index.html`; `js/app.js` → `load()` maps its fields. Without it, `js/data.js` is used.

## Stack
HTML, CSS, JavaScript, Tailwind CSS (CDN). Fonts: Inter. Colours: Sahulat Green #1E7A3E, Fresh Green #2E9B4F, Blue #1D5FA8, Ink #0F2A4A, Mint #F3F8F4.

## Deploy
Drag the folder into Netlify, or `vercel --prod`.

## Screenshots / AI tools used
Add screenshots at 375, 768 and 1280px here, and list AI tools used (Claude).