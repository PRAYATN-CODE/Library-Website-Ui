# 📚 UniLib — Modern University Library Portal

A high-performance, beautifully designed university library portal built with **Next.js 14 App Router**, **Tailwind CSS**, and **Framer Motion**. Solves every pain-point of traditional OPAC/SOUL library systems with a modern, glassmorphic UI, real-time API integration, and an AI-powered chatbot assistant.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 **Glassmorphism UI** | Translucent cards with backdrop blur, dark/light mode |
| ⚡ **Live Book Search** | Powered by the free Open Library API — no API key needed |
| 🔍 **Instant Filtering** | Category, availability, format, sort — all without page reloads |
| 📱 **Fully Responsive** | Mobile-first design with a slide-out drawer for filters |
| 🌓 **Dark / Light Mode** | System-aware with toggle, persisted via `next-themes` |
| ✍️ **Typewriter Hero** | Cycling animated search prompts |
| 🗂️ **Book Detail Modal** | Location, ISBN, publisher, subjects, reserve button || 🤖 **AI Library Assistant** | LibraBot chatbot for book recommendations, shelf locations, and availability || 🏎️ **Performance-first** | Server Components, ISR caching, `next/image` optimisation |
| 🔒 **Perfect SEO** | Metadata API, Open Graph, Twitter Cards, JSON-LD, sitemap, robots |
| ♿ **Accessible** | ARIA labels, skip-to-content, keyboard navigation, focus rings |

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond (display) + DM Sans (body) via `next/font`
- **Theme**: next-themes
- **Data**: Open Library API (free, no key required)
- **Language**: TypeScript

---

## 🚀 Setup & Installation

> **Prerequisites**: Node.js ≥ 18.17 and npm ≥ 9 (or pnpm/yarn)

### Step 1 — Clone / create project

```bash
# If you've downloaded the zip, extract it then:
cd unilib

# OR create fresh and copy files in:
npx create-next-app@14 unilib --typescript --tailwind --app --src-dir no --import-alias "@/*"
cd unilib
```

### Step 2 — Install dependencies

```bash
# npm (recommended)
npm install

# pnpm
pnpm install

# yarn
yarn install
```

If you used `create-next-app`, also install the extra packages:

```bash
npm install framer-motion next-themes lucide-react clsx tailwind-merge
```

### Step 3 — Environment variables

```bash
cp .env.local.example .env.local
# Edit .env.local and set NEXT_PUBLIC_SITE_URL to your domain
```

### Step 4 — Run the development server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the UniLib portal! 🎉

---

## 📦 Production Build

```bash
# Build for production
npm run build

# Start production server
npm start

# Check bundle size & page stats
npm run build 2>&1 | grep -E "Route|Size|First"
```

---

## ☁️ Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel

# Or one-click from GitHub — just push to a repo and connect at vercel.com
```

**Environment variable to set on Vercel:**
```
NEXT_PUBLIC_SITE_URL = https://your-domain.vercel.app
```

---

## 🗂️ Project Structure

```
unilib/
├── app/
│   ├── layout.tsx          # Root layout — fonts, SEO metadata, theme provider
│   ├── page.tsx            # Homepage (Server Component — fetches featured books)
│   ├── globals.css         # Tailwind + CSS custom properties (tokens)
│   ├── robots.ts           # /robots.txt generator
│   ├── sitemap.ts          # /sitemap.xml generator
│   └── catalog/
│       ├── page.tsx        # Catalog route shell (Server Component + Suspense)
│       └── CatalogView.tsx # Interactive catalog (Client Component)
│
├── components/
│   ├── Providers.tsx       # next-themes ThemeProvider wrapper
│   ├── Navbar.tsx          # Sticky glassmorphic navbar with search & mobile drawer
│   ├── ThemeToggle.tsx     # Animated dark/light mode toggle
│   ├── HeroSection.tsx     # Full-viewport hero with typewriter effect
│   ├── TrendingSection.tsx # Horizontal scrolling book carousel
│   ├── BookCard.tsx        # Animated book card with availability badge
│   ├── BookModal.tsx       # Full-detail book modal overlay
│   ├── FilterSidebar.tsx   # Collapsible filter panel (categories, avail, sort)
│   ├── AiChatbot.tsx       # Floating AI assistant chatbot (LibraBot)
│   └── Footer.tsx          # Site footer with links
│
├── lib/
│   ├── openLibrary.ts      # API fetch utilities, data enrichment, client filters
│   └── utils.ts            # cn(), formatAuthors(), truncate(), etc.
│
├── types/
│   └── book.ts             # TypeScript interfaces (Book, FilterState, etc.)
│
├── public/
│   ├── favicon.svg
│   ├── og-image.svg        # Open Graph image
│   └── manifest.json       # PWA manifest
│
├── tailwind.config.ts      # Custom colors, fonts, animations
├── next.config.ts          # Next.js config (image domains)
└── .env.local.example      # Environment variable template
```

---

## 🎨 Design System

### Colors

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg-base` | `#FDFAF5` | `#080C14` | Page background |
| `--bg-surface` | `#FFFFFF` | `#0D1525` | Cards, sections |
| `--accent` | `#C4853A` | `#D4A853` | CTAs, highlights |
| `--text-primary` | `#1A1220` | `#F0EBE3` | Headings, body |
| `--text-secondary` | `#6B6577` | `#8B8FA8` | Supporting text |

### Typography

- **Display / Headings**: Cormorant Garamond (elegant serif)
- **Body / UI**: DM Sans (clean, modern sans)

### Glassmorphism

```css
.glass {
  background: var(--glass-bg);       /* rgba with transparency */
  backdrop-filter: blur(16px);
  border: 1px solid var(--glass-border);
}
```

---

## 📡 API Integration

Uses the **Open Library Search API** — completely free, no registration required.

```
GET https://openlibrary.org/search.json?q={query}&limit=30
```

Cover images:
```
https://covers.openlibrary.org/b/id/{cover_i}-M.jpg
```

The `enrichDoc()` function in `lib/openLibrary.ts` maps raw API responses to the app's `Book` type, adding:
- `availability` — randomly assigned for demo (replace with your DB query)
- `format` — physical vs ebook
- `shelf` — location string
- `category` — inferred from subjects/title

---

## 🔧 Customisation

### Change the default search category queries

Edit `CATEGORY_QUERIES` in `lib/openLibrary.ts`:

```ts
export const CATEGORY_QUERIES: Record<BookCategory, string> = {
  Engineering: "software engineering programming",
  Sciences:    "physics chemistry biology",
  // ...
};
```

### Connect a real backend

Replace the `enrichDoc()` random assignments with actual database calls:

```ts
// lib/openLibrary.ts — enrichDoc()
availability: await db.books.getAvailability(doc.isbn?.[0]),
shelf:        await db.books.getShelfLocation(doc.key),
```

### Add more categories

1. Add the new category to `BookCategory` in `types/book.ts`
2. Add its search query in `CATEGORY_QUERIES` in `lib/openLibrary.ts`
3. It will automatically appear in `FilterSidebar`

---

## ♿ Accessibility

- Skip-to-content link (visible on focus)
- All interactive elements have `aria-label`
- `role="list"` / `role="listitem"` on grids
- Keyboard navigation on cards (`tabIndex`, `onKeyDown`)
- `aria-modal` and focus trap on modals
- Colour contrast meets WCAG AA
- Screen reader-only labels with `.sr-only`

---

## 📈 SEO Checklist

- ✅ `<title>` and `<meta description>` per page
- ✅ Open Graph tags (Facebook, LinkedIn)
- ✅ Twitter Card tags
- ✅ JSON-LD structured data (Library schema)
- ✅ Canonical URLs
- ✅ `/robots.txt` via Next.js Metadata API
- ✅ `/sitemap.xml` with all routes + changeFrequency
- ✅ `<html lang="en">`
- ✅ Semantic HTML (`<main>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- ✅ DNS prefetch for external resources
- ✅ PWA manifest with theme colours

---

## 🏆 Competition Tips

1. **Emphasise the Glassmorphism** — use the dark mode toggle in front of judges
2. **Show live search** — type a query and watch cards animate in instantly
3. **Click a book card** — the detail modal with shelf location is impressive
4. **Demo the AI chatbot** — ask LibraBot for book recommendations and shelf locations
5. **Mobile demo** — resize the window to show the responsive drawer
5. **Compare to SOUL/OPAC** — have a screenshot of the old system ready

---

## 📄 License

MIT — free to use, modify, and deploy for educational purposes.

---

*Built with ♥ using Next.js, Tailwind CSS, and the Open Library API*
