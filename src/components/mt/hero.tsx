'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useBooking } from '@/components/mt/booking-context'
import { Flame, CalendarDays, ChevronDown, MapPin } from 'lucide-react'

const STATS = [
  { value: '4', label: 'BRANCHES IN CAIRO', ar: '٤ فروع' },
  { value: '40+', label: 'CLASSES EVERY WEEK', ar: '+٤٠ حصة أسبوعياً' },
  { value: '20K+', label: 'MEMBERS COMMUNITY', ar: '+٢٠ ألف عضو' },
  { value: 'EGP 0', label: 'HIDDEN FEES. EVER.', ar: 'صفر مصاريف خفية' },
]

export function Hero() {
  const { openBooking } = useBooking()

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/mt/images/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      {/* Ember glow */}
      <div
        className="animate-glow absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-primary/25 blur-[110px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <Badge className="border border-primary/50 bg-primary/15 text-primary hover:bg-primary/15">
              <Flame className="mr-1 h-3.5 w-3.5" aria-hidden />
              BLACK FRIDAY: 0% INTEREST · 0% ADMIN FEES
            </Badge>
            <Badge variant="outline" className="border-border text-muted-foreground">
              CAIRO — EST. THE TEMPLE
            </Badge>
          </div>

          <p className="font-arabic text-xl font-semibold text-primary/90" dir="rtl">
            معبد العضلات — بيتك التاني
          </p>

          <h1 className="mt-2 font-display text-[13vw] leading-[0.92] sm:text-7xl lg:text-8xl">
            THE <span className="text-primary">ULTIMATE</span>
            <br />
            <span className="text-outline">FITNESS</span> CENTER
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Four branches across Cairo. One temple. Live class schedules, upfront
            prices and instant online booking —{' '}
            <span className="font-semibold text-foreground">no DM waiting required.</span>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              onClick={() => openBooking({ goal: 'trial' })}
              className="h-13 h-12 px-7 text-base font-bold tracking-wide shadow-[0_0_28px_rgba(255,77,28,0.4)]"
            >
              <Flame className="mr-2 h-5 w-5" aria-hidden />
              CLAIM YOUR FREE TRIAL
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-border bg-secondary/30 px-7 text-base font-semibold backdrop-blur hover:bg-secondary/60"
              asChild
            >
              <a href="#schedule">
                <CalendarDays className="mr-2 h-5 w-5" aria-hidden />
                SEE THIS WEEK&apos;S SCHEDULE
              </a>
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" aria-hidden />
            <span>Nasr City · New Cairo · El Shorouk · Dokki</span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-card/80 px-5 py-4 backdrop-blur">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl text-primary">{s.value}</dd>
              <dd className="mt-0.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground">
                {s.label}
              </dd>
              <dd className="font-arabic text-xs text-muted-foreground/70" dir="rtl">
                {s.ar}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#branches"
        aria-label="Scroll to branches"
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" aria-hidden />
      </a>
    </section>
  )
}
