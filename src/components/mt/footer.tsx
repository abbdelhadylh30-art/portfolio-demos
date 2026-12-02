'use client'

import type { BranchDto } from '@/lib/mt-data'
import { BRAND, LINKS, MAIN_PHONE, waLink } from '@/lib/mt-constants'
import { Dumbbell, Instagram, Facebook, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'

export function Footer({ branches }: { branches: BranchDto[] }) {
  return (
    <footer className="mt-auto border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Dumbbell className="h-5 w-5" aria-hidden />
              </span>
              <span className="font-display text-xl leading-none tracking-wider">
                MUSCLE TEMPLE
                <span className="block text-[10px] font-sans font-semibold tracking-[0.28em] text-muted-foreground">
                  CLUB — CAIRO
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {BRAND.tagline}. Four branches across Cairo. Bilingual coaching
              (AR/EN), mixed-gender and ladies-only programs, 40+ classes a week.
            </p>
            <p className="font-arabic mt-3 text-sm text-muted-foreground" dir="rtl">
              معبد العضلات — أربعة فروع، معبد واحد.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={LINKS.instagramMain}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @muscletemple.club"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={LINKS.facebookNasr}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook MuscleTempleGym"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Facebook className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={waLink('201112459417', 'Hi Muscle Temple!')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp main branch"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-[#25D366]/60 hover:text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          {/* Branches */}
          <nav aria-label="Branch addresses">
            <h3 className="font-display text-lg tracking-wider text-primary">BRANCHES</h3>
            <ul className="mt-4 space-y-3">
              {branches.map((b) => (
                <li key={b.slug} className="flex items-start gap-2 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                  <div>
                    <p className="font-semibold">{b.name}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">{b.address}</p>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg tracking-wider text-primary">CONTACT</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                <a
                  href={`tel:${MAIN_PHONE.replace(/\s/g, '')}`}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {MAIN_PHONE} (Main / WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                <a href="tel:+201200774443" className="text-muted-foreground hover:text-foreground">
                  +20 12 0077 4443
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                <a href="tel:+201070945453" className="text-muted-foreground hover:text-foreground">
                  +20 10 7094 5453 (New Cairo)
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                <span className="text-muted-foreground">
                  IG: @muscletemple.club · @muscletemple.shorouk
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary/70" aria-hidden />
                <span className="text-muted-foreground">FB: /MuscleTempleGym · /MuscleTempleNC</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display text-lg tracking-wider text-primary">OPENING HOURS</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {branches.map((b) => (
                <li key={b.slug} className="flex items-center justify-between gap-3 rounded-md bg-secondary/30 px-3 py-2">
                  <span className="font-medium">{b.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {b.opensAt} — {b.closesAt}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-xs text-muted-foreground">
              Black Friday 2026 live now: 0% interest &amp; 0% admin fees on all
              subscriptions 3 months+. Limited spots per branch.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 pb-20 pt-4 text-xs text-muted-foreground sm:flex-row sm:px-6 sm:pb-4">
          <p>
            © 2026 {BRAND.name} — {BRAND.domain}. All rights reserved.
          </p>
          <p className="font-arabic" dir="rtl">
            اكتب #MT في كومنت ووجهك جاي المعبد
          </p>
        </div>
      </div>
    </footer>
  )
}
