import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Dumbbell,
  Languages,
  LayoutDashboard,
  MapPin,
  Store,
} from "lucide-react";
import type { ReactNode } from "react";

type Demo = {
  href: string;
  external?: boolean;
  name: string;
  nameAr?: string;
  badge: string;
  niche: string;
  place: string;
  image: string;
  alt: string;
  points: string[];
  tone: string;
};

/* Featured: CaseCraft — full e-commerce build (external deployment) */
const featured: Demo = {
  href: "https://mobile-accessories-store-taupe.vercel.app",
  external: true,
  name: "CaseCraft",
  badge: "E-commerce",
  niche: "Mobile Accessories Store & Custom Case Studio",
  place: "Full e-commerce · EN / AR · RTL",
  image: "/og/casecraft-og.jpg",
  alt: "Premium smartphone in a matte black CaseCraft case with orange rim lighting",
  points: [
    "Complete store: cart, checkout, orders, promos & admin",
    "Custom case design studio with live print preview",
    "Bilingual EN/AR with native RTL · mobile-first",
  ],
  tone: "border-orange-700/40 hover:border-orange-500",
};

/* Category: Fitness & Wellness */
const fitnessDemos: Demo[] = [
  {
    href: "/muscle-temple",
    name: "Muscle Temple Club",
    nameAr: "معبد العضلات",
    badge: "Fitness · Booking Demo",
    niche: "Gym — 4 Branches in Cairo",
    place: "Nasr City · New Cairo · El Shorouk · Dokki",
    image: "/mt/images/hero.png",
    alt: "Muscle Temple Club gym floor with members training under ember-orange lighting",
    points: [
      "Live weekly class schedules across 4 branches",
      "Transparent EGP pricing + ladies-only hours",
      "Booking flow → MT- reference + WhatsApp deep link",
    ],
    tone: "border-red-800/50 hover:border-red-600",
  },
  {
    href: "https://fitness-house-phi.vercel.app",
    external: true,
    name: "Fitness House",
    badge: "Fitness · Studio Site",
    niche: "Boutique Fitness Studio",
    place: "Yoga · Pilates · HIIT · Strength",
    image: "/og/fitness-house-og.png",
    alt: "Fitness House boutique fitness studio — Re-life Your Body",
    points: [
      "Boutique studio brand: programs, coaches & community",
      "Full Next.js build on its own deployment",
      "Re-life Your Body positioning and messaging",
    ],
    tone: "border-rose-700/40 hover:border-rose-500",
  },
];

/* Category: Bilingual booking demos — Egypt & Gulf */
const bookingDemos: Demo[] = [
  {
    href: "/coolfix",
    name: "CoolFix Technical Services",
    nameAr: "كول فيكس",
    badge: "Booking Demo",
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
    badge: "Booking Demo",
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
    badge: "Booking Demo",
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

/* Category: Standalone HTML · Canadian local business */
const staticDemos: Demo[] = [
  {
    href: "/harbourview-driving-school-demo.html",
    name: "Harbourview Driving School",
    badge: "Standalone HTML",
    niche: "Driving School — Nova Scotia",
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
    badge: "Standalone HTML",
    niche: "House Cleaning — Ontario",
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
    badge: "Standalone HTML",
    niche: "HVAC / Water Treatment — Ontario",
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

function SectionHead({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="reveal is-visible mt-16">
      <div className="flex items-center gap-2.5">
        {icon}
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#a98c5f]">
          {label}
        </p>
      </div>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#a89e8d]">
        {children}
      </p>
    </div>
  );
}

function DemoCard({ d }: { d: Demo }) {
  const inner = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={d.image}
          alt={d.alt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14100c]/70 via-transparent to-transparent" />
        <span className="absolute top-4 start-4 rounded-full bg-[#14100c]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#e8ddc7] backdrop-blur">
          {d.badge}
        </span>
        <div className="absolute bottom-4 start-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#e8ddc7]">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {d.place}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl text-[#f4ede0]">{d.name}</h3>
          {d.nameAr ? (
            <span className="font-display text-lg text-[#a98c5f]">{d.nameAr}</span>
          ) : null}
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
          {d.external ? "Open live demo" : "Enter demo"}
          {d.external ? (
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          ) : (
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
          )}
        </span>
      </div>
    </>
  );

  const cls = `group flex flex-col overflow-hidden rounded-2xl border bg-[#1b1710] transition-all duration-500 ${d.tone}`;

  if (d.external) {
    return (
      <a
        href={d.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={d.href} className={cls}>
      {inner}
    </Link>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#14100c] text-[#ece5d8]">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-16">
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
            e-commerce store, gyms, and single-file local-business pages —
            each one is a fictional brand built like a real product.
          </p>
        </div>

        {/* Featured: CaseCraft */}
        <a
          href={featured.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mb-4 mt-2 flex flex-col overflow-hidden rounded-2xl border border-orange-700/40 bg-[#1b1710] transition-all duration-500 hover:border-orange-500 md:flex-row"
        >
          <div className="relative w-full overflow-hidden md:w-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featured.image}
              alt={featured.alt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14100c]/60 via-transparent to-transparent md:bg-gradient-to-r" />
            <span className="absolute top-4 start-4 rounded-full bg-[#14100c]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#e8ddc7] backdrop-blur">
              {featured.badge}
            </span>
            <div className="absolute bottom-4 start-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#e8ddc7]">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {featured.place}
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-center p-6 md:w-1/2 md:p-8">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl text-[#f4ede0]">{featured.name}</h2>
              <span className="rounded-full bg-orange-600/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-orange-400">
                Featured
              </span>
            </div>
            <p className="mt-1 text-[13px] uppercase tracking-[0.18em] text-[#8d8375]">
              {featured.niche}
            </p>
            <ul className="mt-5 space-y-2 text-[13.5px] leading-relaxed text-[#b3a893]">
              {featured.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a98c5f]" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#d9c5a0] transition-colors group-hover:text-[#f4ede0]">
              Open live demo
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </div>
        </a>

        {/* Category: Fitness & Wellness */}
        <SectionHead
          icon={<Dumbbell className="h-4 w-4 text-[#a98c5f]" aria-hidden />}
          label="Fitness &amp; Wellness"
        >
          The gym-side demos: a 4-branch Cairo gym with live schedules and
          instant booking served from this hub, and a boutique studio site
          running on its own deployment.
        </SectionHead>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {fitnessDemos.map((d) => (
            <DemoCard key={d.href} d={d} />
          ))}
        </div>

        {/* Category: Bilingual booking demos */}
        <SectionHead
          icon={<CalendarCheck className="h-4 w-4 text-[#a98c5f]" aria-hidden />}
          label="Booking Demos · Egypt &amp; Gulf"
        >
          Fully bilingual (AR/EN) concept sites with working booking flows —
          every form talks to a real API and lands in the shared dashboard.
        </SectionHead>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bookingDemos.map((d) => (
            <DemoCard key={d.href} d={d} />
          ))}
        </div>

        {/* Category: Standalone HTML · Canadian local business */}
        <SectionHead
          icon={<Store className="h-4 w-4 text-[#a98c5f]" aria-hidden />}
          label="Standalone HTML · Canadian Local Business"
        >
          Single-file landing pages for solo businesses in Nova Scotia and
          Ontario — each ships with full on-page SEO, local-business
          structured data, and a custom Open Graph card.
        </SectionHead>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {staticDemos.map((d) => (
            <DemoCard key={d.href} d={d} />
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
