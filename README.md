# Golden Fairy Resort Gonda — v3 Fast & Gap-Free Bundle

## What's Upgraded in v3
1. **94% Lighter, Fast-Loading Sample Images (9.07 MB → ~485 KB total):**
   - `banquet-hall.jpg` (960×640 progressive JPEG) — Card 4 (*Royal Banquet Hall III*) & Gallery
   - `corporate-events.jpg` (960×640 progressive JPEG) — Card 6 (*Emerald Boutique Hall I*) & Gallery
   - `grand-banquet-showcase.jpg` (960×640 progressive JPEG) — Venue Showcase (*The Golden Fairy Standard*)
   - `room-suite.jpg` (960×640 progressive JPEG) — *Royal Executive Suite* card & Gallery
2. **Core Web Vitals / Speed Boosts:**
   - Hero image switched from slow CSS `background` to `<img fetchpriority="high">` + `<link rel="preload">`.
   - Trimmed Google Fonts loaded asynchronously (no render-blocking blank screen on slow mobile networks).
   - `defer` on `config.js` & `main.js`.
   - `content-visibility: auto` on below-the-fold sections.
   - Explicit `width="960" height="640"` + `aspect-ratio: 3/2` on every image (zero layout shift).
3. **Zero Gaps on Desktop, Tablet & Mobile (320px → 1920px+):**
   - Dynamic filter grid balancing: filtering to 2 cards (*Luxury Stays* or *Catering*) centers cleanly in a symmetrical 2-column layout instead of leaving a 50% blank right-side gap.
   - Hero uses balanced `min-height: clamp(500px, 74svh, 680px)` instead of a stretched 16:9 height on big desktops.
   - Hamburger menu switches cleanly at `<= 1040px` so tablet & small laptop headers never wrap or collide.
   - About badge stays cleanly tucked inside the image corner on mobile.
   - All cards & packages align footers/links on the same horizontal baseline.
   - Mobile form inputs use `16px` font-size (prevents iOS Safari auto-zoom).
   - Smart `.png` ↔ `.jpg` fallback + styled royal placeholder if any of the other 9 images aren't copied into the folder yet (no broken-image icon gaps!).
   - Built-in lightweight Gallery Lightbox (tap/click to zoom, Prev/Next/Escape).

## Flat Root Folder Setup
1. Extract this ZIP into a single flat folder (no subfolders).
2. Remove old heavy `banquet-hall.png` if present (replaced by ultra-fast `banquet-hall.jpg`).
3. Keep your remaining existing images in the same root folder:
   - `hero-resort.png` (or `.jpg` — auto-detected!)
   - `wedding-lawn.png`
   - `suite-room.png`
   - `royal-catering.png`
   - `outdoor-events.jpg`
   - `banquet-events.jpg`
   - `wedding-ceremony.jpg`
   - `room-deluxe.jpg`
   - `room-family.jpg`
4. Want real public listing photos from MakeMyTrip & Justdial? Open `download-real-images.html` in Chrome and save them right into this folder — filenames already match!
5. Go-Live Switch: When the owner confirms, edit `config.js` → set `demoMode: false` and remove the `<meta name="robots" content="noindex, nofollow">` line in `index.html`.
