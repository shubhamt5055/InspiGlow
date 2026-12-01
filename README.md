# InspiGlow - Cloudflare & Astro Migration

Production website migrated from legacy PHP/MySQL to **Astro 7**, **Cloudflare Workers**, and **Cloudflare D1 Database**.

- **Live Worker URL**: [https://inspiglow.shubhamt5055.workers.dev](https://inspiglow.shubhamt5055.workers.dev)
- **Production Domain**: [https://inspiglow.com](https://inspiglow.com)

---

## Architecture & Tech Stack

- **Framework**: [Astro](https://astro.build/) (`^7.3.8`, `output: 'server'` SSR mode)
- **Cloudflare Adapter**: `@astrojs/cloudflare` (`^14.3.4`, Cloudflare Workers with Static Assets)
- **Database**: Cloudflare D1 SQLite Database (`inspiglow-db`, bindings `DB` / `inspiglow_db`)
- **Session/Cache**: Cloudflare KV (`SESSION`)
- **Styling & Interactions**: Tailwind CSS (`glow-home.css` & `glow-shell.css`), Bootstrap + `glow-inner.css` (inner pages), GSAP, Lenis, FontAwesome icons, Nice Select, Venobox

---

## Project Structure

```text
inspiglow-main/
├── d1/
│   ├── init.sql                 # Unified D1 schema and seed SQL
│   ├── schema.sql               # Cloudflare D1 schema (SQLite DDL)
│   └── seed.sql                 # Production seed data
├── public/
│   ├── assets/                  # Compiled CSS, theme CSS/JS, images, fonts
│   ├── blog-images/             # Blog article images
│   ├── uploads/                 # Media and resume uploads
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── llms.txt
├── scripts/
│   └── build-glow-css.mjs       # Builds glow-home.css & glow-shell.css
├── src/
│   ├── components/
│   │   ├── glow/                # Homepage sections & UI components
│   │   ├── Navbar.astro         # Header, desktop dropdowns & mobile drawer
│   │   ├── Footer.astro         # Newsletter, site links, map & mobile accordions
│   │   ├── Breadcrumb.astro     # Inner page hero header
│   │   ├── ServicesSidebar.astro
│   │   ├── AppointmentModal.astro
│   │   └── ScrollTopButton.astro
│   ├── layouts/
│   │   ├── Layout.astro         # Master HTML shell & SEO metadata
│   │   └── AdminLayout.astro    # Admin dashboard layout
│   ├── lib/
│   │   └── db.ts                # D1 query client & static fallback resolver
│   ├── data/
│   │   ├── metadata.json        # 120 pages of SEO titles, canonicals & descriptions
│   │   ├── blogs.json           # Static fallback blog data
│   │   ├── jobs.json            # Static fallback job data
│   │   ├── home.ts              # Homepage content & media references
│   │   ├── footer.ts            # Footer copy, social links & directory columns
│   │   ├── nav.json             # Navigation menu tree
│   │   └── services.ts          # Service catalog data
│   ├── styles/                  # Tailwind & shell reset stylesheets
│   └── pages/                   # Site routes, dynamic pages, admin & API endpoints
├── astro.config.mjs             # Astro config, site URL & 301 redirects
├── wrangler.jsonc               # Cloudflare Workers, KV & D1 bindings
└── package.json
```

---

## Local Development

```bash
# Install dependencies
npm install

# Build Tailwind stylesheets and start local Astro dev server
npm run dev

# Rebuild CSS stylesheets only
npm run build:css

# Preview locally with Wrangler & local D1
npm run preview
```

---

## Cloudflare D1 Database Management

```bash
# Initialize local database
npx wrangler d1 execute inspiglow-db --local --file=./d1/init.sql -y

# Execute migrations/seed on remote production database
npx wrangler d1 execute inspiglow-db --remote --file=./d1/init.sql -y
```

---

## Build & Deployment

```bash
# Build CSS + Astro Cloudflare Worker bundle
npm run build

# Deploy to Cloudflare Workers
npx wrangler deploy --config dist/server/wrangler.json
```
