'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useBooking } from '@/components/mt/booking-context'
import type { ClassDto } from '@/lib/mt-data'
import { Clock, ShieldCheck, Users } from 'lucide-react'

export function Ladies({ classes }: { classes: ClassDto[] }) {
  const { openBooking } = useBooking()

  const ladiesWeekly = classes.filter((c) => c.ladiesOnly).length
  const ladiesBranches = new Set(classes.filter((c) => c.ladiesOnly).map((c) => c.branchSlug)).size

  return (
    <section id="ladies" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <Badge className="mb-3 border border-rose-400/50 bg-rose-400/10 text-rose-300 hover:bg-rose-400/10">
              <Users className="mr-1 h-3.5 w-3.5" aria-hidden />
              LADIES PRE-SALE — EARLY ACCESS OPEN
            </Badge>
            <h2 className="font-display text-5xl tracking-wide sm:text-6xl">
              THE LADIES <span className="text-primary">TEMPLE</span>
            </h2>
            <p className="font-arabic mt-2 text-lg font-semibold text-rose-300/90" dir="rtl">
              قسم السيدات — خصوصية كاملة واحترام من أول لحظة
            </p>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Dedicated ladies-only hours and classes at every branch, female coaches on
              the floor, and a respectful, judgment-free zone — mixed-gender sessions
              remain available for everyone else.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-border bg-card p-4 text-center">
                <p className="font-display text-3xl text-rose-300">{ladiesWeekly}</p>
                <p className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                  LADIES SLOTS / WEEK
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 text-center">
                <p className="font-display text-3xl text-rose-300">{ladiesBranches}</p>
                <p className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                  BRANCHES COVERED
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 text-center">
                <p className="font-display text-3xl text-rose-300">10:30</p>
                <p className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                  DAILY LADIES HOUR
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden />
                Fully screened private hall during ladies hours — no mixed traffic.
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden />
                Ladies Bootcamp &amp; Ladies Iron every weekday at 10:30, Saturday mornings too.
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden />
                Female coaches: Coach Yara, Coach Nada, Coach Salma &amp; Coach Dina.
              </li>
            </ul>

            <Button
              size="lg"
              onClick={() => openBooking({ goal: 'ladies', note: 'Ladies pre-sale — early access membership.' })}
              className="mt-7 h-12 border-rose-400/50 bg-rose-400 px-7 font-bold tracking-wide text-rose-950 hover:bg-rose-400/90"
            >
              <Users className="mr-2 h-5 w-5" aria-hidden />
              JOIN THE LADIES PRE-SALE
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative order-1 aspect-[4/3] overflow-hidden rounded-2xl border border-rose-400/20 lg:order-2"
          >
            <Image
              src="/mt/images/ladies.png"
              alt="Ladies-only fitness studio at Muscle Temple with a woman training with dumbbells"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-lg border border-rose-400/40 bg-background/70 px-3 py-2 backdrop-blur">
              <p className="font-display text-sm tracking-wider text-rose-300">
                DAILY 10:30 — LADIES HOUR
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
