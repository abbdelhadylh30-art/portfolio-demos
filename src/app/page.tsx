import Link from "next/link";
import { ArrowRight, CalendarCheck, Languages, LayoutDashboard, MapPin } from "lucide-react";

const demos = [
  {
    href: "/coolfix",
    name: "CoolFix Technical Services",
    nameAr: "كول فيكس",
    niche: "Home Services / HVAC & Maintenance",
    place: "Cairo · Riyadh",
    image: "/images/coolfix/hero.jpg",
    alt: "HVAC technician repairing an outdoor air-conditioning unit with gauges and tools",
    points: [
      "Bilingual AR/EN · native RTL",
      "5-step dispatch booking → WhatsApp confirmation",
      "Emergency positioning + annual care plans",
    ],
    tone: "border-teal-600/40 hover:border-teal-400",
  },
  {
    href: "/layan",
    name: "Layan Interiors",
    nameAr: "ليان",
    niche: "Interior Architecture Studio",
    place: "Cairo · Dubai",
    image: "/images/layan/hero.jpg",
    alt: "Warm minimalist luxury living room designed by Layan Interiors",
    points: [
      "Bilingual AR/EN · native RTL",
      "Multi-page with crawlable case-study URLs",
      "Consultation booking with budget pre-qualification",
    ],
    tone: "border-layan-bronze/40 hover:border-layan-bronze",
  },
  {
    href: "/lumiere",
    name: "Lumière Aesthetic Clinic",
    nameAr: "لومير",
    niche: "Med Spa / Aesthetic Clinic",
    place: "Jumeirah, Dubai",
    image: "/images/hero.jpg",
    alt: "Calm, premium aesthetic clinic interior",
    points: [
      "Bilingual AR/EN · native RTL",
      "One-page scrollytelling experience",
      "4-step treatment booking wizard + slots",
    ],
    tone: "border-emerald-900/40 hover:border-[var(--emerald-deep)]",
  },
];

const staticDemos = [
  {
    href: "/harbourview-driving-school-demo.html",
    name: "Harbourview Driving School",
    place: "Beechville · Halifax, NS",
    image: "/og/harbourview-driving-school-og.png",
    alt: "Harbourview Driving School training car on a coastal Nova Scotia road at golden hour",
    points: [
      "Single-page lead-gen site with booking form",
      "Local SEO: DrivingSchool + FAQ schema, OG image",
      "Nova Scotia beginner course & road-test packages",
    ],
    tone: "border-sky-800/40 hover:border-sky-600",
  },
  {
    href: "/home-cleaning-barrie-website.html",
    name: "Home Cleaning Services",
    place: "Barrie, ON",
    image: "/og/home-cleaning-barrie-og.png",
    alt: "Freshly cleaned bright living room in Barrie with a cleaning caddy, sunlight streaming in",
    points: [
      "Flat-price service menu with quote form",
      "Local SEO: HouseCleaner + FAQ schema, OG image",
      "Weekly, biweekly, deep & move-out cleans",
    ],
    tone: "border-emerald-700/40 hover:border-emerald-500",
  },
  {
    href: "/simcoe-mechanical-handyman-demo.html",
    name: "Simcoe Mechanical & Water Treatment",
    place: "Barrie · Simcoe County, ON",
    image: "/og/simcoe-mechanical-og.png",
    alt: "HVAC technician servicing a furnace in a Barrie basement utility room",
    points: [
      "24/7 emergency positioning + work-order form",
      "Local SEO: HVACBusiness + FAQ schema, OG image",
      "Furnace, AC, water heaters & treatment",
    ],
    tone: "border-orange-700/40 hover:border-orange-500",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#14100c] text-[#ece5d8]">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16">
        {/* Head */}
        <div className="reveal is-visible mb-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#a98c5f]">
            Abdelhady Gabriel — Concept Spec Demos
          </p>
          <h1 className="font-display mt-5 text-4xl leading-tight text-[#f4ede0] sm:text-5xl">
            Concept demos,
            <br />
            <span className="italic text-[#c8ab77]">built like real products.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#a89e8d]">
            Booking-driven sites for Egypt &amp; the Gulf, a bilingual
            e-commerce store, and single-file local-business pages — each one
            is a fictional brand built like a real product.
          </p>
        </div>

        {/* Featured: CaseCraft — full e-commerce build (external deployment) */}
        <a
          href="https://mobile-accessories-store-taupe.vercel.app"
          className="group mb-6 mt-2 flex flex-col overflow-hidden rounded-2xl border border-orange-700/40 bg-[#1b1710] transition-all duration-500 hover:border-orange-500 md:flex-row"
        >
          <div className="relative w-full overflow-hidden md:w-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/og/casecraft-og.jpg"
              alt="Premium smartphone in a matte black CaseCraft case with orange rim lighting"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14100c]/60 via-transparent to-transparent md:bg-gradient-to-r" />
            <div className="absolute bottom-4 start-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#e8ddc7]">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              Full e-commerce · EN / AR · RTL
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-center p-6 md:w-1/2 md:p-8">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl text-[#f4ede0]">CaseCraft</h2>
              <span className="rounded-full bg-orange-600/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-orange-400">
                Featured
              </span>
            </div>
            <p className="mt-1 text-[13px] uppercase tracking-[0.18em] text-[#8d8375]">
              Mobile Accessories Store &amp; Custom Case Studio
            </p>
            <ul className="mt-5 space-y-2 text-[13.5px] leading-relaxed text-[#b3a893]">
              {[
                "Complete store: cart, checkout, orders, promos & admin",
                "Custom case design studio with live print preview",
                "Bilingual EN/AR with native RTL · mobile-first",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a98c5f]" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#d9c5a0] transition-colors group-hover:text-[#f4ede0]">
              Enter demo
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
            </span>
          </div>
        </a>

        {/* Demo cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {demos.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#1b1710] transition-all duration-500 ${d.tone}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                { }
                <img
                  src={d.image}
                  alt={d.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14100c]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#e8ddc7]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  {d.place}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl text-[#f4ede0]">{d.name}</h2>
                  <span className="font-display text-lg text-[#a98c5f]">{d.nameAr}</span>
                </div>
                <p className="mt-1 text-[13px] uppercase tracking-[0.18em] text-[#8d8375]">
                  {d.niche}
                </p>
                <ul className="mt-5 space-y-2 text-[13.5px] leading-relaxed text-[#b3a893]">
                  {d.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a98c5f]" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#d9c5a0] transition-colors group-hover:text-[#f4ede0]">
                  Enter demo
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Canadian local-business demos (standalone HTML) */}
        <div className="reveal is-visible mt-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#a98c5f]">
            Standalone HTML · Canadian Local Business
          </p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#a89e8d]">
            Single-file landing pages for solo businesses in Nova Scotia and
            Ontario — each ships with full on-page SEO, local-business
            structured data, and a custom Open Graph card.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {staticDemos.map((d) => (
            <a
              key={d.href}
              href={d.href}
              className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#1b1710] transition-all duration-500 ${d.tone}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.image}
                  alt={d.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14100c]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#e8ddc7]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  {d.place}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl text-[#f4ede0]">{d.name}</h2>
                <p className="mt-1 text-[13px] uppercase tracking-[0.18em] text-[#8d8375]">
                  Standalone HTML · SEO-ready
                </p>
                <ul className="mt-5 space-y-2 text-[13.5px] leading-relaxed text-[#b3a893]">
                  {d.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a98c5f]" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#d9c5a0] transition-colors group-hover:text-[#f4ede0]">
                  Enter demo
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Strip */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#2a241b] pt-6 text-[12px] text-[#8d8375]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2">
              <Languages className="h-4 w-4 text-[#a98c5f]" aria-hidden />
              Bilingual AR/EN · RTL-native
            </span>
            <span className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4 text-[#a98c5f]" aria-hidden />
              Booking systems backed by SQLite
            </span>
          </div>
          <Link
            href="/admin"
            className="flex items-center gap-2 uppercase tracking-[0.18em] transition-colors hover:text-[#d9c5a0]"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden />
            Bookings dashboard
          </Link>
        </div>
        <p className="mt-6 text-[11.5px] text-[#6b6355]">
          Next.js 16 · React 19 · Tailwind 4 · shadcn/ui · Prisma — the booking demos share one codebase, deployable separately.
        </p>
      </main>
    </div>
  );
}
