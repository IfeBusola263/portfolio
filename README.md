# Busola Ogunbayo — Portfolio

A production-grade, cyberpunk-themed developer portfolio built with **Next.js 14**, **React 18**, **TypeScript**, and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)

---

## Features

- **Dark cyberpunk aesthetic** with neon cyan / purple / pink glows
- **Fully responsive** — mobile, tablet, desktop
- **Smooth animations** — staggered reveals, hover effects, gradient pulses
- **SEO optimised** — metadata, Open Graph, Twitter cards
- **Accessible** — focus styles, semantic HTML, ARIA labels
- **Single-file content** — all portfolio data lives in `portfolio.tsx` for easy editing
- **Performance-first** — minimal JS, no heavy libraries, efficient CSS

## Sections

| Section   | Description                                  |
|-----------|----------------------------------------------|
| Hero      | Name, title, bio, CTAs, animated decorations |
| Projects  | 3 featured projects with tech & status       |
| Skills    | 4 categories with tagged technologies        |
| Contact   | Email CTA, social links                      |
| Footer    | Copyright, social links                      |

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Framework | Next.js 14 (App Router)           |
| UI        | React 18                          |
| Language  | TypeScript 5                      |
| Styling   | Tailwind CSS 3.4 + custom CSS     |
| Icons     | Lucide React                      |
| Fonts     | Orbitron · Rajdhani · JetBrains Mono (Google Fonts) |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css         # Global styles, animations, utilities
│   ├── layout.tsx          # Root layout with metadata & fonts
│   └── page.tsx            # Home page — renders <Portfolio />
├── portfolio.tsx            # Main component (all sections + data)
├── tailwind.config.js       # Theme: colors, fonts, animations
├── next.config.js           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── postcss.config.js        # PostCSS / Autoprefixer
├── package.json             # Dependencies & scripts
├── .gitignore               # Standard ignore patterns
├── README.md                # This file
└── SETUP_GUIDE.md           # Quick start & deployment guide
```

## Customisation

All content is centralised in **`portfolio.tsx`**:

- **`NAV_LINKS`** — navigation items
- **`PROJECTS`** — featured projects (title, description, tech, features, status)
- **`SKILL_CATEGORIES`** — skill groups with icons and colors
- **`SOCIALS`** — social media links

Edit these arrays to swap in your own content without touching any other file.

### Adding a Resume

Place your resume PDF at `public/resume.pdf`. The "Resume" button in the navbar will download it automatically.

## Deployment

### Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

### Netlify

```bash
npm run build
# Deploy the `.next` folder or use Netlify's Next.js adapter
```

### Static Export

```bash
# Add to next.config.js: output: 'export'
npm run build
# Deploy the `out/` folder anywhere
```

## Scripts

| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## License

MIT — feel free to use and adapt.
