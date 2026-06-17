# Dmitri Truck Website — Setup Guide

## Quick Start

Open a terminal, navigate to this project folder, and run:

```bash
npm install --legacy-peer-deps
npm run dev
```

Then open: **http://localhost:5173**

---

## Full Setup (if needed)

```bash
# 1. Install all dependencies
npm install --legacy-peer-deps

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx        — Fixed navigation with mobile menu
│   │   └── Footer.jsx        — Full footer with CTA band
│   ├── sections/
│   │   ├── Hero.jsx          — Cinematic full-viewport hero
│   │   ├── TrustBar.jsx      — Trust signal strip
│   │   ├── ProblemSection.jsx — Split-screen problem storytelling
│   │   ├── AboutSnapshot.jsx  — About with stats
│   │   ├── ServicesOverview.jsx — Interactive service browser
│   │   ├── IndustriesSection.jsx — Industry hover grid
│   │   ├── LogisticsJourney.jsx  — 5-step process timeline
│   │   ├── BenefitsSection.jsx   — Benefits + comparison table
│   │   ├── CaseStudySection.jsx  — Featured case study
│   │   ├── TestimonialsSection.jsx — Testimonial wall
│   │   └── CtaBanner.jsx    — Full-width CTA with background
│   └── ui/
│       ├── AnimatedText.jsx  — Reusable Framer Motion reveals
│       ├── CursorFollower.jsx — Custom cursor
│       ├── PageHero.jsx      — Inner page hero
│       └── ScrollProgress.jsx — Red scroll progress bar
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Industries.jsx
│   ├── Process.jsx
│   ├── CaseStudies.jsx
│   └── Contact.jsx
├── App.jsx     — Router + Lenis smooth scroll
├── main.jsx    — React entry
└── index.css   — Tailwind + custom design system
```

---

## Tech Stack

| Package | Purpose |
|---------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion | Animations & transitions |
| GSAP | Hero entrance animations |
| @studio-freight/lenis | Smooth scrolling |
| React Router DOM | Client-side routing |
| React Helmet Async | SEO meta management |
| React CountUp | Animated statistics |
| React Intersection Observer | Scroll-triggered reveals |

---

## Design System

Colors (defined in tailwind.config.js):
- `brand-red`: #8B0000 (primary accent)
- `brand-black`: #0A0A0A (background)
- `brand-gray-dark`: #111111
- `brand-gray-mid`: #1A1A1A
- `brand-gray-border`: #333333
- `brand-text-muted`: #888888

Custom CSS classes (index.css):
- `.btn-primary` — Red CTA button
- `.btn-secondary` — Outlined button
- `.heading-xl / .heading-lg / .heading-md` — Typography scale
- `.label-text` — Small uppercase labels
- `.container-xl` — Max-width container
- `.section-padding` — Vertical section spacing
- `.accent-line` — Red horizontal rule

---

## SEO

Each page includes:
- `<title>` and `<meta description>`
- Open Graph and Twitter Card tags (in index.html)
- JSON-LD Schema Markup (Organization, LocalBusiness, Service, FAQ, HowTo)
- Canonical URLs
- Semantic HTML structure

---

## Customization

1. **Colors** — Edit `tailwind.config.js` brand colors
2. **Content** — Update text directly in each page/section component
3. **Images** — Replace Unsplash URLs with your own photography
4. **Contact form** — Connect the form in `Contact.jsx` to a backend or service like Formspree/Resend
5. **Logo** — Replace the inline SVG logo in `Navbar.jsx` and `Footer.jsx`

---

*Designed & Developed by Devlofox — devlofox.com*
