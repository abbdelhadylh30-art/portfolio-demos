# Portfolio Demos — Bilingual Niche Websites

Concept websites with working booking systems, built as spec pieces for businesses in Egypt and the Gulf. Every demo is fully bilingual (English / العربية) with native right-to-left support, and every booking form talks to a real API — server-side validation, human-readable reference codes, and a shared owner dashboard. Alongside the booking demos there are fitness builds (a 4-branch Cairo gym and a boutique studio site) and a full bilingual e-commerce store.

**Live:** <https://demos.abdelhadygabriel.me>

## The demos

| Demo | Category | Niche | Route | What it proves |
| --- | --- | --- | --- | --- |
| **CaseCraft** | E-commerce · featured | Mobile accessories store | [mobile-accessories-store-taupe.vercel.app](https://mobile-accessories-store-taupe.vercel.app) | Full store: cart, checkout, order tracking, promos, reviews, wishlist, AI art inspiration, custom case studio with live print preview, admin dashboard — bilingual EN/AR with native RTL |
| **Muscle Temple Club** · معبد العضلات | Fitness & wellness | Gym — 4 branches in Cairo | `/muscle-temple` | Live weekly class schedules for Nasr City / New Cairo / El Shorouk / Dokki, transparent EGP pricing with Black-Friday tiers, ladies-only hours, branch selector, booking flow with server-side Egyptian-phone validation that returns an `MT-` reference and a WhatsApp deep link — bookings land in the shared dashboard |
| **Fitness House** | Fitness & wellness | Boutique fitness studio | [fitness-house-phi.vercel.app](https://fitness-house-phi.vercel.app) | Full Next.js studio site — yoga, pilates, HIIT & strength programs, coaches and community, "Re-life Your Body" brand experience |
| **CoolFix Technical Services** · كول فيكس | Booking demos · Egypt & Gulf | Home services / HVAC & maintenance | `/coolfix` | 5-step dispatch booking with 2-hour arrival windows, emergency fast-path (+EGP 150), live jobs board, care plans, bilingual WhatsApp deep-link confirmation |
| **Layan Interiors** · ليان | Booking demos · Egypt & Gulf | Interior architecture studio | `/layan` | Multi-page architecture with crawlable case-study URLs (`/work/[slug]`), consultation booking with budget pre-qualification |
| **Lumière Aesthetic Clinic** · لومير | Booking demos · Egypt & Gulf | Med spa / aesthetic clinic | `/lumiere` | One-page scrollytelling experience, 4-step treatment booking wizard with time slots |
| **Bookings dashboard** | — | Owner view | `/admin` | Every request from the booking demos in one place, with status management |

Every demo carries a dedicated 1200×630 Open Graph card (`public/og/`) and an "All demos" button in its header that returns to this hub.

### Standalone HTML demos (Canadian local businesses)

Three single-file landing pages in `public/`, each shipped with full on-page SEO — canonical URLs, Open Graph + Twitter cards, custom 1200×630 OG images in `public/og/`, local-business structured data (with services, hours, geo, FAQ), and a sitemap (`/sitemap.xml`):

| Demo | Niche | Route | Schema |
| --- | --- | --- | --- |
| **Harbourview Driving School** | Driving school — Beechville / Halifax, NS | `/harbourview-driving-school-demo.html` | `DrivingSchool` + `FAQPage` |
| **Home Cleaning Services** | House cleaning — Barrie, ON | `/home-cleaning-barrie-website.html` | `HouseCleaner` + `FAQPage` |
| **Simcoe Mechanical & Water Treatment** | HVAC / water treatment — Barrie, ON | `/simcoe-mechanical-handyman-demo.html` | `HVACBusiness` + `FAQPage` |

Start at `/` for the hub that links them all.

## Why these niches

High customer value, terrible incumbent websites, and work that's "too boring" for most agencies to chase — home services businesses live and die by their booking flow, interior designers need to own their portfolio instead of renting reach on Instagram, and aesthetic clinics sell trust before they sell treatments. Gyms are the same story on a faster clock: classes fill up and empty out by the hour, so Muscle Temple Club puts the whole schedule online with live spots-left counts and books trials in seconds instead of DMs. All of these markets in Egypt and the Gulf are WhatsApp-first and genuinely bilingual, which is exactly where an AR/EN site with native RTL wins.

## Tech stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS 4** · **shadcn/ui** (Radix primitives)
- **framer-motion** for reveals and booking-step transitions
- **zustand** for cross-component booking state (e.g. "book this treatment" preselect)

## Architecture notes

- **Per-brand i18n, zero route duplication** — each demo carries its own dictionary pair (`*-content-en.ts` / `*-content-ar.ts`) behind a provider built on `useSyncExternalStore` + `localStorage`. Language flips instantly, `dir="rtl"` swaps the whole document, and Arabic uses proper Arabic-script fonts (Amiri / IBM Plex Sans Arabic) instead of a Latin fallback.
- **Real booking flows** — every form POSTs to a route handler (`/api/bookings`, `/api/layan-bookings`, `/api/coolfix-bookings`) with server-side validation and returns a reference code (`LUM-`, `LY-`, `CF-` + 6 chars). The admin dashboard reads them all back.
- **One catch-all API route, one serverless function** — all booking endpoints live in `src/app/api/[[...path]]/route.ts` on purpose: serverless platforms isolate memory per route file, so a single file means a single shared store and bookings land in `/admin` in real time.
- **In-memory store by design** — `src/lib/db.ts` is a ~100-line store with a Prisma-shaped interface, so the demos deploy anywhere with zero setup. Data resets on cold start; swap in Prisma/Supabase behind the same interface for a real client build.
- **SEO as a feature** — per-page metadata, Open Graph, and JSON-LD (`MedicalClinic`, `ProfessionalService`, `HomeAndConstructionBusiness` + `FAQPage`) on every demo. The demo deployments are `noindex` (they're fictional businesses) — real client builds flip that on.
- **Performance budget** — images are pre-compressed (the whole three-site bundle ships a few MB of assets), fonts are self-hosted via `next/font`, and pages are static wherever possible.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

Then:

- `/` — hub
- `/coolfix` · `/layan` · `/lumiere` — the booking demos
- `/muscle-temple` — Muscle Temple Club gym site
- `/admin` — bookings dashboard

## Data disclaimer

All businesses, treatments, projects, reviews, phone numbers, and addresses are fictional and generated for demonstration purposes. Bookings are stored in memory and reset when the server restarts.

---

Built by [Abdelhady Gabriel](https://abdelhadygabriel.me) — bilingual (AR/EN) web experiences for businesses in Egypt and the Gulf.
