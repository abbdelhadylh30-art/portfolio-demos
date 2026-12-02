'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/mt/booking-context'
import { Badge } from '@/components/ui/badge'
import { Dumbbell, UtensilsCrossed, TrendingUp, ShieldCheck, BadgePercent } from 'lucide-react'

const POINTS = [
  {
    icon: ShieldCheck,
    title: 'Certified coaches',
    text: 'NASM & ISSA-certified trainers across all 4 branches.',
  },
  {
    icon: Dumbbell,
    title: 'Custom programming',
    text: 'Built around your body, your schedule and your goal.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Nutrition guidance',
    text: 'Egyptian-kitchen-friendly meal plans. No rabbit food.',
  },
  {
    icon: TrendingUp,
    title: 'Tracked progress',
    text: 'Monthly body-composition check-ins, numbers on paper.',
  },
]

const PACKS = [
  { name: 'Single Session', base: 500, bf: 450, unit: 'session' },
  { name: '8-Session Pack', base: 3600, bf: 3240, unit: 'pack' },
  { name: '12-Session Pack', base: 4800, bf: 4320, unit: 'pack' },
]

export function PersonalTraining() {
  const { openBooking } = useBooking()

  return (
    <section id="pt" className="scroll-mt-20 border-y border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border"
          >
            <Image
              src="/mt/images/pt.png"
              alt="Personal trainer spotting a client during a bench press session at Muscle Temple"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <p className="font-arabic text-lg font-semibold text-foreground" dir="rtl">
                كوتش واحد.. هدف واحد.. نتيجة واحدة
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-3 bg-destructive/15 text-destructive hover:bg-destructive/15">
              <BadgePercent className="mr-1 h-3.5 w-3.5" aria-hidden />
              BLACK FRIDAY: 10% OFF ALL PT PACKS
            </Badge>
            <h2 className="font-display text-5xl tracking-wide sm:text-6xl">
              PERSONAL <span className="text-primary">TRAINING</span>
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              One coach, one plan, zero excuses. PT is a full product at Muscle Temple —
              assessment, programming, nutrition and monthly tracking, all included.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {POINTS.map((p) => (
                <div key={p.title} className="rounded-lg border border-border bg-card p-4">
                  <p.icon className="h-5 w-5 text-primary" aria-hidden />
                  <p className="mt-2 font-semibold">{p.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PACKS.map((pack) => (
                <div
                  key={pack.name}
                  className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-center"
                >
                  <p className="text-xs font-semibold tracking-wider text-muted-foreground">
                    {pack.name.toUpperCase()}
                  </p>
                  <p className="mt-1 font-display text-2xl text-primary">
                    EGP {pack.bf.toLocaleString('en-EG')}
                  </p>
                  <p className="text-xs text-muted-foreground line-through">
                    EGP {pack.base.toLocaleString('en-EG')}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold tracking-wider text-amber-300">
                    SAVE 10% — LIVE NOW
                  </p>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              onClick={() => openBooking({ goal: 'pt', note: 'Personal training session inquiry — 10% off pack.' })}
              className="mt-6 h-12 px-7 font-bold tracking-wide"
            >
              <Dumbbell className="mr-2 h-5 w-5" aria-hidden />
              BOOK A PT SESSION
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
