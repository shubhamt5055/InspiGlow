# InspiGlow Project Structure (Components & Services Map)

Yeh guide poore website ke har **component**, **data file**, aur **service page** ki exact location aur role dikhata hai taaki code samajhna aur edit karna bilkul easy ho. Kisi bhi path par click karke aap seedhe us file ya folder me ja sakte hain.

---

## 1. Layouts & Global Styles
| File | Role |
| :--- | :--- |
| [`src/layouts/Layout.astro`](src/layouts/Layout.astro) | Main website shell (`<head>`, SEO meta, [`Navbar`](src/components/Navbar.astro), [`Footer`](src/components/Footer.astro), [`ScrollTopButton`](src/components/ScrollTopButton.astro)) |
| [`src/layouts/AdminLayout.astro`](src/layouts/AdminLayout.astro) | Admin dashboard sidebar, top bar & wrapper |
| [`src/styles/_template-base.css`](src/styles/_template-base.css) | Base font/selection/image fallback rules |
| [`src/styles/_template.css`](src/styles/_template.css) | Tailwind component buttons (`.g-btn`, `.g-cta-btn`), scroll reveals & orbit geometry |
| [`src/styles/_glow-extra.css`](src/styles/_glow-extra.css) | Navbar/Footer/Service-detail Tailwind `@apply` rules |
| [`src/styles/_shell-reset.css`](src/styles/_shell-reset.css) | High-contrast overrides for Header/Footer on Bootstrap inner pages |
| [`src/styles/_admin.css`](src/styles/_admin.css) | Admin-only Tailwind component styles |

---

## 2. Data Files ([`src/data/`](src/data))
| File | What Is Inside |
| :--- | :--- |
| [`src/data/home.ts`](src/data/home.ts) | Homepage sections text, images, hero cards, services list, team, testimonials, orbit CTA |
| [`src/data/services.ts`](src/data/services.ts) | Central `serviceCategories` hierarchy & URL/count helpers (`generateServiceUrl`, `countServices`) |
| [`src/data/footer.ts`](src/data/footer.ts) | Footer about text, social links, primary columns, and service directory columns |
| [`src/data/nav.json`](src/data/nav.json) | Desktop & mobile navigation menu items |
| [`src/data/metadata.json`](src/data/metadata.json) | Page-wise SEO titles, descriptions, keywords, and canonical URLs |
| [`src/data/blogs.json`](src/data/blogs.json) | Fallback/seed blog posts |
| [`src/data/jobs.json`](src/data/jobs.json) | Fallback/seed career openings |

---

## 3. Components ([`src/components/`](src/components))

### Global / Shared Components
| File | Where Used | Purpose |
| :--- | :--- | :--- |
| [`src/components/Navbar.astro`](src/components/Navbar.astro) | All public pages | Desktop pill header + nested dropdowns + mobile drawer |
| [`src/components/Footer.astro`](src/components/Footer.astro) | All public pages | Newsletter form, quick links, contact info, Lucknow map & service links |
| [`src/components/Breadcrumb.astro`](src/components/Breadcrumb.astro) | Inner pages | Hero banner with page title & breadcrumb links |
| [`src/components/ServicesSidebar.astro`](src/components/ServicesSidebar.astro) | Service, Course & Location pages | Nested service category accordion, Spa hours, Quick Email & [`AppointmentModal`](src/components/AppointmentModal.astro) |
| [`src/components/AppointmentModal.astro`](src/components/AppointmentModal.astro) | Included via [`ServicesSidebar.astro`](src/components/ServicesSidebar.astro) | `#staticBackdrop2` appointment / course inquiry modal & [`/ajax/process_contact`](src/pages/ajax/process_contact.ts) submit |
| [`src/components/ScrollTopButton.astro`](src/components/ScrollTopButton.astro) | [`Layout.astro`](src/layouts/Layout.astro) | Floating scroll-to-top button |

### Homepage Sections ([`src/components/glow/`](src/components/glow))
Render order inside [`src/pages/index.astro`](src/pages/index.astro):
1. [`Hero.astro`](src/components/glow/Hero.astro) — Hero banner, rotating bridal card wheel, CTA buttons & 5-card offerings strip
2. [`About.astro`](src/components/glow/About.astro) — *Where Ritual Meets Radiance* story, CEO booking details & 3-photo collage
3. [`Features.astro`](src/components/glow/Features.astro) — *Why You Choose Our InspiGlow Salon* 2x2 checklist & 2-image collage
4. [`Gallery.astro`](src/components/glow/Gallery.astro) — *Let's See Our Gallery* filterable photo grid & lightbox preview
5. [`Services.astro`](src/components/glow/Services.astro) — *Explore Our Signature Services* 6 signature service cards
6. [`Process.astro`](src/components/glow/Process.astro) — *How It Works?* 3 circular steps
7. [`Categories.astro`](src/components/glow/Categories.astro) — *Explore Categories* 8 category cards
8. [`Counters.astro`](src/components/glow/Counters.astro) — Animated client/award statistics
9. [`Team.astro`](src/components/glow/Team.astro) — *Our Experience Specialists* 3 specialist cards
10. [`Testimonials.astro`](src/components/glow/Testimonials.astro) — *What Our Clients Say* auto-playing swipe carousel (also reused on [`about-us.astro`](src/pages/about-us.astro))
11. [`Journal.astro`](src/components/glow/Journal.astro) — *Read Latest News & Blog* dynamic featured + 2 stacked blog cards
12. [`OrbitCTA.astro`](src/components/glow/OrbitCTA.astro) — Rotating dual-ring orbital booking CTA

### UI Primitives ([`src/components/glow/ui/`](src/components/glow/ui))
- [`Button.astro`](src/components/glow/ui/Button.astro) — Primary / dark / light pill button
- [`Icon.astro`](src/components/glow/ui/Icon.astro) — Crisp inline Lucide-style SVG icons
- [`SectionHeading.astro`](src/components/glow/ui/SectionHeading.astro) — Shared accent eyebrow + serif heading (`left` / `center`)
- [`SectionTag.astro`](src/components/glow/ui/SectionTag.astro) — Rounded pill section badge

---

## 4. All Services Pages ([`src/pages/services/`](src/pages/services) — 79 Files)

### Services Landing
- `/services` → [`src/pages/services/index.astro`](src/pages/services/index.astro)

### Standalone Packages & Home Services
- `/services/pre-wedding-shoot` → [`src/pages/services/pre-wedding-shoot/index.astro`](src/pages/services/pre-wedding-shoot/index.astro)
- `/services/groom-packages` → [`src/pages/services/groom-packages/index.astro`](src/pages/services/groom-packages/index.astro)
- `/services/mehandi-service-packages` → [`src/pages/services/mehandi-service-packages/index.astro`](src/pages/services/mehandi-service-packages/index.astro)
- `/services/home-services` → [`src/pages/services/home-services/index.astro`](src/pages/services/home-services/index.astro)

### Body Services (`/services/body-services/*`)
- `/services/body-services` → [`src/pages/services/body-services/index.astro`](src/pages/services/body-services/index.astro)
- `/services/body-services/body-massage` → [`src/pages/services/body-services/body-massage.astro`](src/pages/services/body-services/body-massage.astro)
- `/services/body-services/body-polishing` → [`src/pages/services/body-services/body-polishing.astro`](src/pages/services/body-services/body-polishing.astro)
- `/services/body-services/d-tan` → [`src/pages/services/body-services/d-tan.astro`](src/pages/services/body-services/d-tan.astro)
- `/services/body-services/face-pack` → [`src/pages/services/body-services/face-pack.astro`](src/pages/services/body-services/face-pack.astro)

### Hair Services (`/services/hair-services/*`)
- `/services/hair-services` → [`src/pages/services/hair-services/index.astro`](src/pages/services/hair-services/index.astro)
- `/services/hair-services/hair-wash` → [`src/pages/services/hair-services/hair-wash.astro`](src/pages/services/hair-services/hair-wash.astro)
- `/services/hair-services/hair-styling` → [`src/pages/services/hair-services/hair-styling.astro`](src/pages/services/hair-services/hair-styling.astro)
- `/services/hair-services/hair-spa` → [`src/pages/services/hair-services/hair-spa.astro`](src/pages/services/hair-services/hair-spa.astro)
- `/services/hair-services/hair-massage` → [`src/pages/services/hair-services/hair-massage.astro`](src/pages/services/hair-services/hair-massage.astro)

### Nail Services (`/services/nail-services/*`)
- `/services/nail-services` → [`src/pages/services/nail-services/index.astro`](src/pages/services/nail-services/index.astro)
- `/services/nail-services/nail-art` → [`src/pages/services/nail-services/nail-art.astro`](src/pages/services/nail-services/nail-art.astro)
- `/services/nail-services/permanent-nail-paint` → [`src/pages/services/nail-services/permanent-nail-paint.astro`](src/pages/services/nail-services/permanent-nail-paint.astro)
- `/services/nail-services/refill` → [`src/pages/services/nail-services/refill.astro`](src/pages/services/nail-services/refill.astro)

### Skin Care Services (`/services/skin-care-services/*`)
- `/services/skin-care-services` → [`src/pages/services/skin-care-services/index.astro`](src/pages/services/skin-care-services/index.astro)
- `/services/skin-care-services/threading` → [`src/pages/services/skin-care-services/threading.astro`](src/pages/services/skin-care-services/threading.astro)
- `/services/skin-care-services/cleanup-services` → [`src/pages/services/skin-care-services/cleanup-services.astro`](src/pages/services/skin-care-services/cleanup-services.astro)
- `/services/skin-care-services/facial-services` → [`src/pages/services/skin-care-services/facial-services.astro`](src/pages/services/skin-care-services/facial-services.astro)
- `/services/skin-care-services/massage-services` → [`src/pages/services/skin-care-services/massage-services.astro`](src/pages/services/skin-care-services/massage-services.astro)
- `/services/skin-care-services/waxing-services` → [`src/pages/services/skin-care-services/waxing-services.astro`](src/pages/services/skin-care-services/waxing-services.astro)
- `/services/skin-care-services/manicure-and-pedicure-services` → [`src/pages/services/skin-care-services/manicure-and-pedicure-services.astro`](src/pages/services/skin-care-services/manicure-and-pedicure-services.astro)

### Gents Services (`/services/gents/*`)
- `/services/gents` → [`src/pages/services/gents/index.astro`](src/pages/services/gents/index.astro)
- `/services/gents/hair-colour` → [`src/pages/services/gents/hair-colour.astro`](src/pages/services/gents/hair-colour.astro)
- **Hair Cut & Finish** ([`src/pages/services/gents/hair-cut-finish/`](src/pages/services/gents/hair-cut-finish)):
  - [`index.astro`](src/pages/services/gents/hair-cut-finish/index.astro), [`head-massage.astro`](src/pages/services/gents/hair-cut-finish/head-massage.astro), [`shampoo-conditioning.astro`](src/pages/services/gents/hair-cut-finish/shampoo-conditioning.astro), [`hair-beard-colouring.astro`](src/pages/services/gents/hair-cut-finish/hair-beard-colouring.astro), [`cut-and-hair-care.astro`](src/pages/services/gents/hair-cut-finish/cut-and-hair-care.astro)
- **Skin Care** ([`src/pages/services/gents/skin-care/`](src/pages/services/gents/skin-care)):
  - [`index.astro`](src/pages/services/gents/skin-care/index.astro), [`manicure.astro`](src/pages/services/gents/skin-care/manicure.astro), [`pedicure.astro`](src/pages/services/gents/skin-care/pedicure.astro)
- **Hair Treatments** ([`src/pages/services/gents/hair-treatments/`](src/pages/services/gents/hair-treatments)):
  - [`index.astro`](src/pages/services/gents/hair-treatments/index.astro), [`scalp-treatments.astro`](src/pages/services/gents/hair-treatments/scalp-treatments.astro)
- **Hair Texture** ([`src/pages/services/gents/hair-texture/`](src/pages/services/gents/hair-texture)):
  - [`index.astro`](src/pages/services/gents/hair-texture/index.astro), [`perming.astro`](src/pages/services/gents/hair-texture/perming.astro), [`straightening.astro`](src/pages/services/gents/hair-texture/straightening.astro), [`smoothening.astro`](src/pages/services/gents/hair-texture/smoothening.astro), [`rebonding.astro`](src/pages/services/gents/hair-texture/rebonding.astro)
- **Beard Grooming** ([`src/pages/services/gents/beard-grooming/`](src/pages/services/gents/beard-grooming)):
  - [`index.astro`](src/pages/services/gents/beard-grooming/index.astro), [`beard-trim.astro`](src/pages/services/gents/beard-grooming/beard-trim.astro), [`beard-styling.astro`](src/pages/services/gents/beard-grooming/beard-styling.astro), [`beard-shave.astro`](src/pages/services/gents/beard-grooming/beard-shave.astro), [`luxury-shave-beard-spa.astro`](src/pages/services/gents/beard-grooming/luxury-shave-beard-spa.astro)

### Ladies Services (`/services/ladies/*`)
- `/services/ladies` → [`src/pages/services/ladies/index.astro`](src/pages/services/ladies/index.astro)
- **Hair Styling** ([`src/pages/services/ladies/hair-styling/`](src/pages/services/ladies/hair-styling)):
  - [`index.astro`](src/pages/services/ladies/hair-styling/index.astro), [`hair-cut.astro`](src/pages/services/ladies/hair-styling/hair-cut.astro), [`global-colouring.astro`](src/pages/services/ladies/hair-styling/global-colouring.astro), [`hair-oiling.astro`](src/pages/services/ladies/hair-styling/hair-oiling.astro), [`blow-dry.astro`](src/pages/services/ladies/hair-styling/blow-dry.astro), [`root-touch-up.astro`](src/pages/services/ladies/hair-styling/root-touch-up.astro), [`head-massage.astro`](src/pages/services/ladies/hair-styling/head-massage.astro), [`roller-setting.astro`](src/pages/services/ladies/hair-styling/roller-setting.astro)
- **Make Up** ([`src/pages/services/ladies/make-up/`](src/pages/services/ladies/make-up)):
  - [`index.astro`](src/pages/services/ladies/make-up/index.astro), [`base-makeup.astro`](src/pages/services/ladies/make-up/base-makeup.astro), [`eye-makeup.astro`](src/pages/services/ladies/make-up/eye-makeup.astro), [`party-make-up.astro`](src/pages/services/ladies/make-up/party-make-up.astro), [`engagement-makeup.astro`](src/pages/services/ladies/make-up/engagement-makeup.astro), [`bridal-reception-make-up.astro`](src/pages/services/ladies/make-up/bridal-reception-make-up.astro)
- **Facials & Rituals** ([`src/pages/services/ladies/facials-rituals/`](src/pages/services/ladies/facials-rituals)):
  - [`index.astro`](src/pages/services/ladies/facials-rituals/index.astro), [`bleach.astro`](src/pages/services/ladies/facials-rituals/bleach.astro)
- **Hair Treatments** ([`src/pages/services/ladies/hair-treatments/`](src/pages/services/ladies/hair-treatments)):
  - [`index.astro`](src/pages/services/ladies/hair-treatments/index.astro), [`hair-volumizing.astro`](src/pages/services/ladies/hair-treatments/hair-volumizing.astro), [`scalp-treatment.astro`](src/pages/services/ladies/hair-treatments/scalp-treatment.astro)
- **Nail Care** ([`src/pages/services/ladies/nail-care/`](src/pages/services/ladies/nail-care)):
  - [`index.astro`](src/pages/services/ladies/nail-care/index.astro), [`nail-filling.astro`](src/pages/services/ladies/nail-care/nail-filling.astro)
- **Hand & Feet** ([`src/pages/services/ladies/hand-feet/`](src/pages/services/ladies/hand-feet)):
  - [`index.astro`](src/pages/services/ladies/hand-feet/index.astro), [`spa-manicure.astro`](src/pages/services/ladies/hand-feet/spa-manicure.astro), [`spa-pedicure.astro`](src/pages/services/ladies/hand-feet/spa-pedicure.astro)
- **Hair Texture** ([`src/pages/services/ladies/hair-texture/`](src/pages/services/ladies/hair-texture)):
  - [`index.astro`](src/pages/services/ladies/hair-texture/index.astro), [`rebonding.astro`](src/pages/services/ladies/hair-texture/rebonding.astro), [`perming.astro`](src/pages/services/ladies/hair-texture/perming.astro), [`colour-protection.astro`](src/pages/services/ladies/hair-texture/colour-protection.astro), [`hair-smoothening.astro`](src/pages/services/ladies/hair-texture/hair-smoothening.astro), [`hair-keratin-treatment.astro`](src/pages/services/ladies/hair-texture/hair-keratin-treatment.astro)

---

## 5. Other Website Pages, Academy, Locations & Admin
- **Main Pages**: [`src/pages/index.astro`](src/pages/index.astro), [`about-us.astro`](src/pages/about-us.astro), [`packages.astro`](src/pages/packages.astro), [`gallery.astro`](src/pages/gallery.astro), [`blog.astro`](src/pages/blog.astro), [`career.astro`](src/pages/career.astro), [`contact-us.astro`](src/pages/contact-us.astro), [`404.astro`](src/pages/404.astro)
- **Academy Courses**: [`src/pages/beauty-course.astro`](src/pages/beauty-course.astro), [`beautician-course.astro`](src/pages/beautician-course.astro), [`makeup-course.astro`](src/pages/makeup-course.astro), [`self-makeup-course.astro`](src/pages/self-makeup-course.astro), [`bridal-makeup-masterclass.astro`](src/pages/bridal-makeup-masterclass.astro), [`one-month-basic-to-advance-professional-makeup-course.astro`](src/pages/one-month-basic-to-advance-professional-makeup-course.astro), [`advanced-skill-upgrade-course-for-makeup-artists.astro`](src/pages/advanced-skill-upgrade-course-for-makeup-artists.astro)
- **Lucknow Locations** ([`src/pages/location/`](src/pages/location)): [`alambagh`](src/pages/location/alambagh.astro), [`aliganj`](src/pages/location/aliganj.astro), [`ashiyana`](src/pages/location/ashiyana.astro), [`chinhat`](src/pages/location/chinhat.astro), [`chowk`](src/pages/location/chowk.astro), [`gomti-nagar`](src/pages/location/gomti-nagar.astro), [`hazratganj`](src/pages/location/hazratganj.astro), [`indra-nagar`](src/pages/location/indra-nagar.astro), [`jankipuram`](src/pages/location/jankipuram.astro), [`krishna-nagar`](src/pages/location/krishna-nagar.astro), [`nishatganj`](src/pages/location/nishatganj.astro), [`telibagh`](src/pages/location/telibagh.astro), [`vikas-nagar`](src/pages/location/vikas-nagar.astro)
- **Dynamic Routes**: [`src/pages/[category]/index.astro`](src/pages/%5Bcategory%5D/index.astro), [`src/pages/[category]/[slug].astro`](src/pages/%5Bcategory%5D/%5Bslug%5D.astro), [`src/pages/job-details/[slug].astro`](src/pages/job-details/%5Bslug%5D.astro)
- **Admin Dashboard** ([`src/pages/admin/`](src/pages/admin)): [`index.astro`](src/pages/admin/index.astro), [`blogs.astro`](src/pages/admin/blogs.astro), [`post-blog.astro`](src/pages/admin/post-blog.astro), [`edit-blog.astro`](src/pages/admin/edit-blog.astro), [`jobs.astro`](src/pages/admin/jobs.astro), [`post-job.astro`](src/pages/admin/post-job.astro), [`edit-job.astro`](src/pages/admin/edit-job.astro), [`job-applications.astro`](src/pages/admin/job-applications.astro), [`contact.astro`](src/pages/admin/contact.astro), [`logout.astro`](src/pages/admin/logout.astro)
- **API / AJAX**: [`src/pages/api/`](src/pages/api) ([`blogs.ts`](src/pages/api/blogs.ts)) & [`src/pages/ajax/`](src/pages/ajax) ([`process_contact.ts`](src/pages/ajax/process_contact.ts), [`submit_application.ts`](src/pages/ajax/submit_application.ts)) & [`src/pages/admin/ajax/`](src/pages/admin/ajax)
