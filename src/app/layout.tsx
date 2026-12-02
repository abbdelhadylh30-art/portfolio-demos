import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Jost,
  Amiri,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Jost({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const displayAr = Amiri({
  variable: "--font-display-ar",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

const bodyAr = IBM_Plex_Sans_Arabic({
  variable: "--font-body-ar",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://demos.abdelhadygabriel.me"),
  title: "Concept Spec Demos — Abdelhady Gabriel",
  description:
    "Concept websites with real booking flows, bilingual AR/EN builds, fitness apps, and full e-commerce — spec pieces for niche local businesses. By Abdelhady Gabriel.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Concept Spec Demos — Abdelhady Gabriel",
    description:
      "Bilingual booking sites, a custom-case commerce build, and single-file local-business pages — every demo is a real, working product.",
    url: "/",
    siteName: "Abdelhady Gabriel — Concept Spec Demos",
    type: "website",
    images: [
      {
        url: "/og/demos-hub-og.jpg",
        width: 1200,
        height: 630,
        alt: "Concept Spec Demos — a collection of production-grade demo websites by Abdelhady Gabriel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Concept Spec Demos — Abdelhady Gabriel",
    description:
      "Bilingual booking sites, a custom-case commerce build, and single-file local-business pages — every demo is a real, working product.",
    images: ["/og/demos-hub-og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} ${displayAr.variable} ${bodyAr.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
