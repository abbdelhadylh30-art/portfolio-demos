import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue, Cairo } from "next/font/google";

import { BRAND } from "@/lib/mt-constants";

/* Muscle Temple's own type stack — Bebas display, Cairo for Arabic, Geist body.
   The CSS variables are applied to the .mt-scope wrapper so they never leak
   into the hub's own demos. */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline} | 4 Branches in Cairo`,
  description:
    "Train at Cairo's temple of muscle. 4 branches: Nasr City, New Cairo, El Shorouk, Dokki. Live class schedules, transparent pricing, ladies-only hours and online booking — no DMs needed.",
  keywords: [
    "Muscle Temple Club",
    "gym Cairo",
    "Nasr City gym",
    "New Cairo gym",
    "El Shorouk gym",
    "Dokki gym",
    "ladies gym Cairo",
    "personal training Cairo",
  ],
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "One temple. Four branches. Live schedules, upfront prices, instant booking.",
    siteName: BRAND.name,
    type: "website",
  },
};

export default function MuscleTempleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} ${bebas.variable} ${cairo.variable} mt-scope`}
    >
      {children}
    </div>
  );
}
