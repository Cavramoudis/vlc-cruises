# Vouliagmeni Luxury Cruises — Website

A bespoke, static luxury website for **Vouliagmeni Luxury Cruises (VLC)** — private day-cruise
yacht charters on the Athenian Riviera and the Saronic Gulf.

No build step, no framework, no dependencies. Pure HTML, CSS and vanilla JavaScript, designed to
deploy anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any static host / S3 bucket).

## Design language
- **Aegean Noir** — black `#0b0b0d` + gold `#c9a44c`, classical & restrained.
- Type: *Cormorant Garamond* (display) + *Jost* (UI/body), via Google Fonts.
- Real photography of the actual fleet & Greek destinations (extracted from the client brochures).

## Structure
```
/                         Home
/fleet/                   Our Fleet
/fleet/iris/              Iris — Cranchi 37ft (intimate)
/fleet/phoenix/           Phoenix — Posillipo 48ft (social)
/fleet/sani/              Sani — Cantieri di Pisa 70ft (grand)
/experiences/             Experiences
/experiences/athenian-riviera-escape/
/experiences/saronic-gulf-journey/
/about/                   About
/gallery/                 Gallery
/plan-your-cruise/        Enquiry form
404.html · sitemap.xml · robots.txt
css/main.css · js/main.js · assets/ (logo + images)
```

## Run locally
The site uses **root-relative paths**, so it must be *served* (not opened via `file://`):
```bash
cd /Users/christosavramoudis/VLC
python3 -m http.server 8091
# open http://localhost:8091/
```

## ⚠️ Before going live — replace these placeholders
1. **Domain** — all canonical/OG URLs use `https://www.vouliagmenicruises.gr`. Find & replace with the real domain
   (also in `sitemap.xml`, `robots.txt`, and each page's `<head>`).
2. **Phone** — `+30 210 000 0000` (footer + Plan Your Cruise). Replace with the real number.
3. **Email** — `info@vouliagmenicruises.gr`. Replace with the real inbox.
4. **Social links** — Instagram / Facebook / WhatsApp `href="#"` in the footer → real profile URLs.
5. **Enquiry form** — currently front-end only (shows a thank-you on submit). Wire it to a backend or a form
   service (Formspree, Netlify Forms, Web3Forms) — set the `<form>` `action`/`method`, or keep the JS handler
   and POST via fetch. See `js/main.js` (`form[data-enquiry]`).
6. **Pricing** — experience pages say "From — · on enquiry". Add real prices if desired.

## Brochures
Branded PDF brochures are in `assets/brochures/`.

## Notes
- `_raw/` (extracted source assets) and `_brief/` (build briefs) are working folders — safe to delete before deploy,
  and excluded in `robots.txt`.
- Accessibility: semantic landmarks, alt text, keyboard-navigable lightbox, `prefers-reduced-motion` respected.
