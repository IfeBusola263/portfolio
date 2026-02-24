# Setup & Deployment Guide

Quick reference for getting the portfolio running locally and deploying it to production.

---

## Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (or yarn / pnpm)

## Quick Start

```bash
# Clone the repo (or download the ZIP)
git clone <your-repo-url>
cd portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the portfolio.

---

## Customising Content

All portfolio content lives in a single file: **`portfolio.tsx`**.

### 1. Personal Information

Update the hero section text, bio, and stats directly in the `HeroSection` component.

### 2. Projects

Edit the `PROJECTS` array at the top of the file:

```tsx
const PROJECTS = [
  {
    title: 'Your Project Name',
    tagline: 'Short tagline',
    description: 'Detailed description...',
    tech: ['React', 'Node.js'],
    features: [
      { icon: Zap, text: 'Feature description' },
    ],
    status: 'Live',
    statusColor: 'text-emerald-400', // emerald = live, amber = in progress
    accentFrom: 'from-cyan-500',
    accentTo: 'to-blue-600',
    glowColor: 'rgba(6,182,212,0.12)',
  },
];
```

### 3. Skills

Edit the `SKILL_CATEGORIES` array to change categories, icons, and individual skills.

### 4. Social Links

Edit the `SOCIALS` array to add or remove social profiles.

### 5. SEO Metadata

Update `app/layout.tsx` to change the page title, description, Open Graph tags, and Twitter card data.

### 6. Resume

Drop your resume PDF at `public/resume.pdf`. Create the `public/` folder if it doesn't exist:

```bash
mkdir -p public
cp ~/path/to/your/resume.pdf public/resume.pdf
```

---

## Building for Production

```bash
npm run build
npm run start    # Runs on port 3000 by default
```

---

## Deployment Options

### Vercel (Recommended)

The easiest option for Next.js projects:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your repo
4. Vercel auto-detects Next.js — just click "Deploy"

Or via CLI:

```bash
npx vercel
```

### Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect your GitHub repo
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Install the Next.js plugin for full SSR support

### GitHub Pages (Static Export)

For static hosting, add this to `next.config.js`:

```js
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};
```

Then:

```bash
npm run build
# Deploy the `out/` folder to GitHub Pages
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

---

## Troubleshooting

| Problem                  | Solution                                                |
|--------------------------|---------------------------------------------------------|
| Fonts not loading        | Check your internet connection (Google Fonts CDN)       |
| Animations not working   | Ensure Tailwind config includes all animation keyframes |
| Build fails              | Run `npm install` again, check Node.js ≥ 18             |
| Styles missing           | Verify `globals.css` is imported in `app/layout.tsx`    |
| Resume 404               | Place PDF at `public/resume.pdf`                        |

---

## Performance Tips

- **Images**: Use `next/image` with WebP/AVIF if you add project screenshots
- **Fonts**: Already using `display=swap` for optimal loading
- **CSS**: Tailwind purges unused styles in production automatically
- **Bundle**: No heavy animation libraries — all CSS-based for minimal JS

---

Built with Next.js 14 · React 18 · TypeScript · Tailwind CSS
