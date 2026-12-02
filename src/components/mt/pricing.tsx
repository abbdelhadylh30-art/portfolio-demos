'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/mt/booking-context'
import type { PlanDto } from '@/lib/mt-data'
import { Check, BadgePercent, ArrowRight } from 'lucide-react'

function egp(n: number) {
  return n.toLocaleString('en-EG')
}

export function Pricing({ plans }: { plans: PlanDto[] }) {
  const { openBooking } = useBooking()

  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-arabic text-lg font-semibold text-primary" dir="rtl">
            كل الأسعار واضحة — من غير رسايل
          </p>
          <h2 className="mt-1 font-display text-5xl tracking-wide sm:text-6xl">
            EVERY PRICE. <span className="text-primary">UPFRONT.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            No &quot;price in DM&quot; games. Pick your plan here, walk in, lift.
            Students pay less — it is that simple.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {plans.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative flex flex-col rounded-xl border bg-card p-5 ${
                p.popular
                  ? 'border-primary shadow-[0_0_36px_rgba(255,77,28,0.18)]'
                  : 'border-border'
              }`}
            >
              {p.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary font-bold tracking-wider text-primary-foreground">
                  MOST POPULAR
                </Badge>
              )}
              {p.blackFriday && !p.popular && (
                <Badge
                  variant="outline"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 border-primary/60 bg-background text-primary"
                >
                  <BadgePercent className="mr-1 h-3 w-3" aria-hidden />
                  0% INTEREST
                </Badge>
              )}

              <h3 className="font-display text-2xl tracking-wide">{p.name}</h3>
              <p className="font-arabic text-sm text-muted-foreground" dir="rtl">
                {p.nameAr}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>

              <div className="mt-4">
                {p.durationMonths === 0 ? (
                  <p className="font-display text-4xl text-primary">
                    EGP {egp(p.priceEgp)}
                    <span className="text-lg text-muted-foreground"> / day</span>
                  </p>
                ) : (
                  <>
                    <p className="font-display text-4xl text-primary">
                      EGP {egp(p.priceEgp)}
                      {p.durationMonths === 1 && (
                        <span className="text-lg text-muted-foreground"> / month</span>
                      )}
                    </p>
                    {p.durationMonths > 1 && (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        ≈ EGP {egp(p.perMonthEgp ?? 0)} / month · {p.durationMonths} months total
                      </p>
                    )}
                    {p.studentPriceEgp && (
                      <p className="mt-1 text-xs font-semibold text-amber-300">
                        Students: EGP {egp(p.studentPriceEgp)} — save EGP{' '}
                        {egp(p.priceEgp - p.studentPriceEgp)}
                      </p>
                    )}
                  </>
                )}
              </div>

              <ul className="mt-4 flex-1 space-y-2 border-t border-border pt-4 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`mt-5 h-11 font-bold tracking-wide ${
                  p.popular ? '' : 'variant-outline'
                } ${p.popular ? '' : 'border-primary/40 bg-transparent text-primary hover:bg-primary/10'}`}
                variant={p.popular ? 'default' : 'outline'}
                onClick={() =>
                  openBooking({
                    goal: 'membership',
                    note: `Interested in the ${p.name} plan (EGP ${egp(p.priceEgp)}${p.durationMonths > 1 ? ` total, 0% interest installments` : ''}).`,
                  })
                }
              >
                START {p.name.toUpperCase()}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
              </Button>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-2 rounded-xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl tracking-wide">
              BLACK FRIDAY 2026 — <span className="text-primary">0% INTEREST · 0% ADMIN FEES</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              On every plan 3 months and longer. Limited subscriptions per branch —
              first come, first served.
            </p>
          </div>
          <Button
            size="lg"
            className="h-12 shrink-0 font-bold tracking-wide shadow-[0_0_24px_rgba(255,77,28,0.35)]"
            onClick={() => openBooking({ goal: 'membership', note: 'Black Friday 0% interest plan inquiry.' })}
          >
            <BadgePercent className="mr-2 h-5 w-5" aria-hidden />
            GRAB THE OFFER
          </Button>
        </div>
      </div>
    </section>
  )
}
