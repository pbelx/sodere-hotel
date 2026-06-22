## Sodere Hotel — Addis Ababa

Build a sleek single-page hotel site using the selected "Boutique elegance" direction (forest green + gold + cream, Playfair Display + Inter).

### Sections (in order)
1. **Fixed top nav** — SODERE wordmark, links (Rooms, Dining, Spa, Addis Ababa), "Reserve a Stay" CTA
2. **Hero** — "Refined Serenity" headline, intro copy, side hero image, "Since 1994" gold badge
3. **The Collection** — dark forest section, 3 room cards (Terrace Suite, Deluxe Twin, Executive Loft) with prices
4. **Life at Sodere** — staggered image pair + numbered amenities list (Ethiopic Spa, Sodere Kitchen, The Garden)
5. **Footer** — contact, social, legal

### Implementation
- Replace `src/routes/index.tsx` placeholder with the homepage
- Wire design tokens (forest `#1A3636`, gold `#C5A059`, cream `#F9F7F2`, slate `#4A4A4A`) into `src/styles.css` as semantic tokens — overwrite existing background/primary/accent rather than introducing custom Tailwind classes
- Add Playfair Display + Inter via Google Fonts link in `__root.tsx` head
- Generate 7 images via imagegen for the hero, 3 room cards, and 2 amenity tiles — save to `src/assets/`, import as ES modules
- Update route `head()` with hotel-specific title, description, og tags
- Single-page; nav links scroll to in-page anchors (acceptable since this is one homepage, not multi-section site)

### Out of scope
- Functional booking form / availability check
- Separate Rooms/Dining/Spa routes
- CMS or backend

Want me to also split Rooms / Dining / Spa into their own routes, or keep it as a single landing page for now?