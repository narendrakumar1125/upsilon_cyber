# Upsilon Cyber Defense — Enterprise Website

Premium enterprise cybersecurity website built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Brand

**Upsilon Cyber Defense** — Defending modern enterprises against advanced threats with 24/7 managed security operations.

## Features

- Dark enterprise theme (navy, cyan, violet accents)
- Glassmorphism cards, cyber grid backgrounds, glowing orbs
- Framer Motion scroll reveals, carousels, animated counters
- Sticky blurred navbar with mobile menu
- Theme toggle (dark/light via `ThemeContext`)
- SEO metadata in `utils/metadata.ts`

## Pages

| Route | Description |
|-------|-------------|
| `/` | Full marketing homepage (hero, services, SOC, industries, threat intel, etc.) |
| `/services` | Service catalog with category filters |
| `/services/[id]` | Individual service detail |
| `/solutions` | Solution pillars |
| `/industries` | Industry verticals |
| `/about` | Company story |
| `/resources` | Reports & advisories |
| `/blog` | Blog listing |
| `/careers` | Open roles |
| `/case-studies` | Customer outcomes |
| `/contact` | Enterprise contact form |

## Project Structure

```
components/enterprise/
  sections/     # Homepage sections
  layout/       # PageShell, Footer, PageHero
  ui/           # Section, GlassCard, CyberBackground, ScrollReveal
data/
  enterprise-content.ts
  services.json
```

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Offline Preview

Double-click **`OPEN-THIS-WEBSITE.html`** for a static HTML preview (no Node.js required).

## License

ISC
