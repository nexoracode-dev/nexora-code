# NEXORA CODE

**NEXORA CODE** is an independent digital studio focused on bespoke websites, restaurant platforms, e-commerce stores, booking systems, web applications, and AI-powered digital solutions.

This repository contains the public portfolio site, four interactive demo templates, and the groundwork for a reusable commercial template library.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Local Development](#local-development)
- [Demo Templates](#demo-templates)
- [Contact Form (Formspree)](#contact-form-formspree)
- [WhatsApp Integration](#whatsapp-integration)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Customizing Demos](#customizing-demos)
- [Accessibility & Performance](#accessibility--performance)
- [License & Credits](#license--credits)
- [Roadmap](#roadmap)

---

## Overview

NEXORA CODE designs and engineers premium digital experiences for brands that refuse to look ordinary. Every project is built from scratch — no recycled templates, no generic layouts. The studio delivers:

- **Business Websites** — corporate sites, landing pages, multi-market messaging
- **Restaurant & Cafe Platforms** — interactive menus, QR ordering, table booking
- **E-Commerce Stores** — product catalogs, shopping carts, checkout flows
- **Booking Systems** — clinic, salon, studio scheduling
- **Custom Web Applications** — dashboards, portals, MVPs, graduation projects
- **AI-Powered Digital Solutions** — assistants, automation, workflow orchestration

All projects are bilingual (English / Arabic) with full RTL/LTR support and responsive design across mobile, tablet, and desktop.

---

## Features

- Bilingual EN / AR with RTL/LTR layout mirroring
- Responsive layout for mobile, tablet, and desktop
- Interactive project concept modal with live demo links
- Contact form ready for Formspree (configurable endpoint)
- WhatsApp inquiry option (configurable phone number)
- Accessible keyboard navigation, focus-visible states, and reduced-motion support
- Clean static HTML/CSS/JavaScript — no build step or external runtime libraries
- WebP image optimization throughout all templates
- SEO-ready: canonical URLs, Open Graph, structured data (JSON-LD), sitemap, robots.txt
- Four complete interactive demo templates
- Modular shared CSS/JS base for all demos

---

## Project Structure

```
nexora-studio/
├── index.html              # Main portfolio page (NEXORA CODE)
├── styles.css              # Main site styles (1765+ lines)
├── script.js               # Main site interactions (IIFE, bilingual, modal, form)
├── robots.txt              # GitHub Pages ready (placeholder YOUR_USERNAME)
├── sitemap.xml             # GitHub Pages ready (placeholder YOUR_USERNAME)
├── README.md               # This file
├── .gitignore              # Secrets, OS, IDE ignores
├── assets/                 # Shared images and icons
│   ├── favicon.svg
│   ├── og-image.png        # Original OG image (39KB)
│   ├── og-image.webp       # Optimized OG image (18.7KB)
│   └── demo-*.png          # Unused concept screenshots (preserved)
└── demos/
    ├── _shared/
    │   ├── base.css        # Shared demo base styles (155 lines)
    │   └── demo.js         # Shared bilingual interactions (36 lines)
    ├── sora-cafe/
    │   ├── index.html      # Interactive cafe demo
    │   ├── styles.css      # Cafe-specific warm espresso theme
    │   ├── app.js          # Menu, cart, booking logic (487 lines)
    │   └── assets/         # 5 original WebP + 10 new WebP product photos
    ├── meridian/
    │   ├── index.html      # Corporate business demo
    │   └── assets/         # 7 WebP images (hero, services, work)
    ├── veyra/
    │   ├── index.html      # E-commerce store demo
    │   └── assets/         # 7 WebP images (hero, 6 products)
    └── pulseai/
        ├── index.html      # AI SaaS dashboard demo
        └── assets/         # 5 WebP images (hero, overview, agents, workflows, analytics)
```

---

## Technologies Used

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic structure, accessibility, SEO metadata |
| **CSS3** | Layout (Grid/Flexbox), animations, responsive breakpoints, CSS variables, RTL/LTR |
| **JavaScript (ES6+)** | IIFE modules, bilingual switching, modal, form validation, cart logic |
| **WebP** | Image optimization (50-85% size reduction vs PNG/JPG) |
| **Google Fonts** | Space Grotesk, Inter, JetBrains Mono, IBM Plex Sans Arabic, Plus Jakarta Sans |
| **SVG** | Icons, favicon, inline graphics |
| **JSON-LD** | Structured data for search engines |
| **GitHub Pages** | Static hosting (no build step required) |
| **Formspree** | Contact form backend (configurable) |

No build tools, bundlers, or npm packages required. The project runs as pure static files.

---

## Local Development

Because the project uses no build step, any static server works:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

Then open `http://localhost:8000/`.

Opening `index.html` directly via `file://` may affect some browser features, so a local server is recommended.

### Testing

```bash
# JavaScript syntax check
node --check script.js
node --check demos/sora-cafe/app.js
node --check demos/_shared/demo.js

# Image verification
python -c "from PIL import Image; print(Image.open('assets/og-image.webp').size)"
```

---

## Demo Templates

### 1. SORA Roastery & Bistro — Restaurant & Cafe
**Path:** `demos/sora-cafe/`

A complete interactive cafe experience featuring:
- Bilingual EN/AR menu with 16 specialty items
- Interactive menu with live S/M/L sizes, prices, and calories
- Shopping cart with quantity management
- Table reservation system
- Floating coffee beans animation layer
- Warm espresso luxury theme with caramel accents
- 15 WebP images (5 original + 10 product photos)

### 2. Meridian Advisory — Corporate Business
**Path:** `demos/meridian/`

A professional business website featuring:
- Hero section with abstract dashboard visualization
- Three service cards with professional WebP images
- Three case study cards (Advisory Portal, Market Entry, Analytics)
- Contact form with email and WhatsApp integration
- Corporate navy-and-emerald theme

### 3. VEYRA Essentials — E-Commerce Store
**Path:** `demos/veyra/`

A modern e-commerce storefront featuring:
- 6 product cards with real WebP photography
- Shopping cart with quantity and total calculation
- WhatsApp checkout integration
- Product search and sort functionality
- Minimalist black-and-emerald design

### 4. PulseAI Ops — AI Web Application
**Path:** `demos/pulseai/`

A SaaS dashboard concept featuring:
- Live operations dashboard with KPI cards
- Interactive command bar with simulated AI responses
- Three AI agent cards (Research, Writer, Analyzer)
- Feature showcase with real WebP imagery
- Dark tech theme with violet/cyan accents

---

## Contact Form (Formspree)

The form is wired to `FORM_SPREE_ENDPOINT` in `script.js`. Until a real endpoint is set, submitting shows a "not configured" message instead of a fake success.

### Setup

1. Create a form at [Formspree](https://formspree.io/)
2. Copy your endpoint (e.g., `https://formspree.io/f/xxxxxxx`)
3. Open `script.js` and set:
   ```js
   const FORM_SPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
   ```
4. Submit the form and confirm the Formspree dashboard notification

Never commit API keys or private credentials.

---

## WhatsApp Integration

The WhatsApp number is configurable in two places:

- `WHATSAPP_NUMBER` in `script.js` (used for the form's WhatsApp button)
- The hardcoded link in `index.html` (header, footer, and floating button)

### Setup

Replace both with your real number (international format, without `+`):

```js
// script.js
const WHATSAPP_NUMBER = '9665XXXXXXXXX';
```

```html
<!-- index.html -->
<a href="https://wa.me/9665XXXXXXXXX?text=...">
```

---

## GitHub Pages Deployment

### Prerequisites

1. Create a dedicated GitHub repository (e.g., `nexora-code`)
2. Ensure the repository is public (for free Pages hosting)

### Steps

1. **Initialize repository** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Connect to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/nexora-code.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable Pages:**
   - Go to repo Settings → Pages
   - Source: Deploy from branch
   - Branch: `main` / `/ (root)`
   - Save

4. **Update SEO files** with the real Pages URL:
   - `robots.txt`: Replace `YOUR_USERNAME` in the Sitemap URL
   - `sitemap.xml`: Replace `YOUR_USERNAME` in all `<loc>` tags

5. **Test:** Visit `https://YOUR_USERNAME.github.io/nexora-code/`

### Important Notes

- A project site is served under a subpath: `https://USERNAME.github.io/REPO/`
- No custom domain (CNAME) is configured yet
- All asset paths are relative (`assets/`, `demos/...`) — they work correctly on GitHub Pages subpaths
- Do not add a custom domain until the commercial launch

---

## Customizing Demos

Each demo is self-contained with its own `index.html`, `styles.css` (or shared `base.css`), and `assets/`.

### SORA Cafe (`demos/sora-cafe/`)
- Content is defined in `app.js` (`menuItems` array)
- Text is bilingual (`data-ar` / `data-en`)
- Images are stored in `demos/sora-cafe/assets/`
- Theme uses warm espresso/caramel palette

### Meridian (`demos/meridian/`)
- Uses shared `base.css` + inline `<style>` for card media
- Images in `demos/meridian/assets/`
- Corporate navy-and-emerald theme

### Veyra (`demos/veyra/`)
- Uses shared `base.css` + inline `<style>` for product cards
- Images in `demos/veyra/assets/`
- Minimalist black-and-emerald design

### PulseAI (`demos/pulseai/`)
- Uses shared `base.css` + inline `<style>` for features
- Images in `demos/pulseai/assets/`
- Dark tech theme with violet/cyan accents

### Customization Checklist
1. Replace text/images in the relevant HTML/JS
2. Adjust colors via CSS variables (`:root`)
3. Keep EN/AR pairs together and preserve RTL/LTR behavior
4. Test all four breakpoints (mobile, tablet, desktop, large)
5. Verify form submissions and WhatsApp links

---

## Accessibility & Performance

### Accessibility
- Skip-to-content link on all pages
- `:focus-visible` outlines for keyboard navigation
- Focus trap in project modal (Tab/Shift+Tab cycling)
- `aria-live` for form status messages
- `prefers-reduced-motion` support (disables animations)
- ARIA labels on interactive elements
- Semantic HTML structure

### Performance
- WebP images with `loading="lazy"` throughout
- Reduced aurora/marquee animations on mobile
- Subset font weights (only used weights loaded)
- `font-display: swap` for all Google Fonts
- No external JavaScript libraries (pure vanilla JS)
- CSS variables for efficient theme switching

---

## License & Credits

- Portfolio content and demo branding belong to **NEXORA CODE**
- Third-party fonts served from Google Fonts under their respective licenses
- SORA Cafe demo images sourced from Unsplash/Pexels (commercial use permitted)
- SVG icons are custom-designed (no external icon library)

---

## Roadmap

- [ ] Production contact form integration (Formspree endpoint)
- [ ] SEO finalization (canonical, sitemap with real domain, structured data)
- [ ] Reusable commercial template library:
  1. Restaurant & Cafe — ✅ Complete
  2. Corporate Business — ✅ Complete
  3. Hotel & Hospitality — 📋 Planned
  4. Medical Clinic — 📋 Planned
- [ ] PWA manifest and offline support
- [ ] Custom domain (nexoracode.com) at commercial launch
- [ ] Google Analytics / Tag Manager integration

---

*Last updated: December 2026*
*NEXORA CODE — Building the Next Digital Era.*