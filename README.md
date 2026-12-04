# Baobab Women Network — baobabswomennetwork.com

Rebrand and expansion of the Baobab Women Network site. It used to be one long page plus a form. It is now a seven-page site with a new plum and magenta palette. Light mode is the default, and visitors can switch to dark mode.

## Install

This is the **complete project**. `node_modules` and `.next` are left out.

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # production check before pushing
```

If you're replacing your existing folder, keep your `.git` folder (and any `.env` files) and replace everything else with this zip. Then run `npm install` again.

Tested with Node 22, Next.js 16.4 (Turbopack), React 19.3, framer-motion 12, lucide-react 0.540 and Tailwind CSS 4.3. `npm run build` passes, and all pages are statically generated.

## Hero images

Every hero background is a file in `public/hero/`: `home-1.jpg` to `home-4.jpg` for the homepage slideshow, plus `about.jpg`, `programmes.jpg`, `mentors.jpg`, `get-involved.jpg`, `contact.jpg`, `join.jpg` and `not-found.jpg`. They currently hold the existing photos as placeholders. To change one, overwrite the file and keep its name. **`HERO-IMAGE-PROMPTS.md` has the generation prompt for every slot.** Alt text and focal points live in `content/site.ts → heroImages`.

## Buttons & hover states

Every button and text link was hovered in an automated test, on every page and in both themes. Text contrast was measured at rest and on hover, and all of them meet WCAG AA (4.5:1). Buttons sitting on photos use white text on a dark overlay and were checked by eye. Dark mode deepens Vibrant Pink slightly (`#D62A8C`) so white button text stays readable. Small pink text uses its own token (`text-brand-ink`), so it stays legible on blush and on deep plum.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Photo slideshow hero, partner logo marquee, our story, why the baobab, the 8 focus areas, the Digital Futures spotlight, how it works, impact, the mentors marquee, two paths, FAQ |
| `/about` | Story, mission & vision, values, how we work, journey timeline, impact |
| `/programmes` | All 8 focus areas in detail, Baobab Digital Futures (flyer lightbox), Cohort 04 mentors, how it works, full FAQ |
| `/mentors` | All 10 mentors with a lightbox, who mentors, become a mentor |
| `/get-involved` | 6 ways to help (each opens a pre-filled email), why partner, partner logos |
| `/contact` | Email-first contact block, topic shortcuts, socials, Lagos time, FAQ |
| `/join` | Restyled application form plus a "what happens next" panel |
| 404 | Branded not-found page |

Also included: a sitemap (`/sitemap.xml`), `/robots.txt`, Open Graph and Twitter cards, NGO JSON-LD, a page-transition curtain and a skip-to-content link. Animations respect `prefers-reduced-motion`.

## Palette & theme

All colours live in `app/globals.css` as CSS variables, and the values come straight from the palette board.

- **Light (default):** Plum `#5A0D4F` headings, Magenta Pink `#D81B7D` buttons and links, Mauve `#B56590` accents, Blush `#F8D6E6` sections, Cream `#FFF7F9` background, Plum Ink `#3A1F3B` body text, Gold `#F4B400` callouts.
- **Dark:** Deep Plum `#3B0A3A` background, Grape `#5D1A5B` cards, Vibrant Pink `#E43A9A` buttons, Lilac Mist `#C78EB6` accents, Lavender Grey `#E4D7E8` text, Soft Mist `#F7F2F9` headings, Amber Gold `#F4B400`.

Components use semantic tokens (`bg-page`, `bg-card`, `text-heading`, `text-muted`, `bg-brand`…), so one class works in both themes. The toggle sits in the navbar. The visitor's choice is saved in `localStorage` (`bwn-theme`), and an inline script applies it before paint so the page never flashes.

## Editing copy

All text and data is in **`content/site.ts`**: stats, story, values, focus areas, mentors, partners, FAQ, ways to help and contact topics. Images are wired up in `lib/images.ts`. To swap a photo, replace the file in `/public` and keep its name.

## Before launch

- [ ] **Email:** `hello@baobabswomennetwork.com` is a placeholder in `content/site.ts`. Confirm that inbox exists, or change it.
- [ ] **Social links:** all four are `#` in `content/site.ts → socials`.
- [ ] **Application form:** `components/join/ApplyForm.tsx` still only pretends to submit (same as before). Wire it to Formspree, an API route, a Google Sheet or similar so applications are actually saved.
- [ ] **Domain:** point `baobabswomennetwork.com` at Vercel. `site.url` drives canonical URLs, the sitemap and the OG tags.
- [ ] **Mentor details:** Rosemary's full name now comes from her mentor card (Rosemary Rashidatu Ohenlen). Sandra's card image reads "Nwosa", while the site text uses "Nwosu". Confirm the correct spelling.
- [ ] **Hero photos:** generate the 11 hero images from `HERO-IMAGE-PROMPTS.md` (or use real event photos) and drop them into `public/hero/`.
- [ ] **Privacy policy / terms:** the old footer linked to `#`. Those links were removed until real pages exist.
