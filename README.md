# Apex Pulse Fitness — Demo Website

A multi-page fitness coaching and gym website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **GSAP (`ScrollTrigger`)**, and **Lenis** smooth scrolling. Designed as a white-label demo that can be rebranded per client in minutes via [`src/site.config.ts`](src/site.config.ts) and [`src/theme.ts`](src/theme.ts).

## Pages
- `/` — Home (hero wordmark rise-in, scroll-scrubbed statement, count-up stats, counter-scrolling diagonal marquees, sticky stacking program cards, member result cards, CTA banner)
- `/about` — Story, head trainer & coaching team, 5-pillar scroll methodology, core principles, facilities & amenities
- `/programs` — Strength Floor, Personal Training, Group Classes, 5-step process, responsive Mon–Sat class timetable, FAQ accordion
- `/results` — Member outcomes & sample transformation stories
- `/journal` & `/journal/:slug` — Training, nutrition, and recovery articles
- `/pricing` — Monthly / Quarterly billing toggle (10% quarterly discount), WhatsApp plan checkout links, FAQ
- `/contact` — Pre-filled WhatsApp inquiry form, live `Asia/Kolkata` Open/Closed studio status, Google Maps embed & directions

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Includes [`vercel.json`](vercel.json) for static SPA routing on Vercel.
