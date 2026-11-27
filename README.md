# InspiGlow - Cloudflare & Astro Migration

Production website migrated from legacy PHP/MySQL to **Astro 5**, **Cloudflare Workers**, and **Cloudflare D1 Database**.

- **Live Worker URL**: [https://inspiglow.alightway001.workers.dev](https://inspiglow.alightway001.workers.dev)
- **Production Domain**: [https://inspiglow.com](https://inspiglow.com)

---

## Architecture & Tech Stack

- **Framework**: [Astro](https://astro.build/) (v5/v7 SSR mode)
- **Cloudflare Adapter**: `@astrojs/cloudflare` (Cloudflare Workers with Static Assets)
- **Database**: Cloudflare D1 SQLite Database (`inspiglow-db`)
- **Session/Cache**: Cloudflare KV (`inspiglow-session`)
- **Customer Support**: Integrated Tawk.to live chat widget
- **Styling**: Native CSS tokens, responsive layout, FontAwesome icons, Slick carousel, Nice Select

---

## Project Structure

```
InspiGlow/
├── d1/
│   ├── init.sql                 # Unified D1 schema and seed SQL
│   ├── schema.sql               # Cloudflare D1 schema (SQLite DDL)
│   ├── seed.sql                 # Production seed data
│   └── original_mysql_dump.sql  # Preserved original MySQL dump
├── public/
│   ├── assets/                  # CSS, JS, images, fonts
│   ├── blog-images/             # Blog article images
│   ├── uploads/                 # Media and resume uploads
│   ├── robots.txt
│   ├── sitemap.xml
│   └── llms.txt
├── src/
│   ├── components/
│   │   ├── Navbar.astro         # Header & navigation menu
│   │   ├── Footer.astro         # Footer & Tawk.to live chat
│   │   ├── ServicesSidebar.astro
│   │   └── LocationSidebar.astro
│   ├── layouts/
│   │   └── Layout.astro         # Master HTML shell & SEO metadata
│   ├── lib/
│   │   └── db.ts                # D1 query client & static fallback resolver
│   ├── data/
│   │   ├── metadata.json        # 116 pages of SEO titles, canonicals, descriptions
│   │   ├── blogs.json           # Offline fallback blog data
│   │   └── jobs.json            # Offline fallback job data
│   └── pages/                   # All 100+ pages, clean routes, and SSR endpoints
├── astro.config.mjs             # Astro server configuration & 301 redirects
├── wrangler.jsonc               # Cloudflare Workers & D1 configuration
└── package.json
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start local Astro development server
npm run dev

# Or test with local Wrangler and local D1 database
npm run preview
```

---

## Cloudflare D1 Database Management

```bash
# Initialize local database
npx wrangler d1 execute inspiglow-db --local --file=./d1/init.sql -y

# Execute migrations on remote production database
npx wrangler d1 execute inspiglow-db --remote --file=./d1/init.sql -y
```

---

## Build & Deployment

```bash
# Compile Astro Cloudflare bundle
npm run build

# Deploy to Cloudflare Workers
npx wrangler deploy --config dist/server/wrangler.json
```
