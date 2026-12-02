'use client'

import { motion } from 'framer-motion'
import { useBooking } from '@/components/mt/booking-context'
import type { TestimonialDto } from '@/lib/mt-data'
import { Star, Quote } from 'lucide-react'

export function Testimonials({ testimonials }: { testimonials: TestimonialDto[] }) {
  const { openBooking } = useBooking()

  return (
    <section id="reviews" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-arabic text-lg font-semibold text-primary" dir="rtl">
              أعضاء حقيقيين.. نتايج حقيقية
            </p>
            <h2 className="mt-1 font-display text-5xl tracking-wide sm:text-6xl">
              WORD INSIDE <span className="text-primary">THE TEMPLE</span>
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              20K+ strong community across Cairo — and every review you read here is
              from a verified member.
            </p>
          </div>
          <button
            onClick={() => openBooking({ goal: 'trial' })}
            className="shrink-0 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Become member #20,001 — claim your free trial
          </button>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="flex flex-col rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s <= t.rating ? 'fill-primary text-primary' : 'text-muted-foreground/40'
                      }`}
                      aria-hidden
                    />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-primary/40" aria-hidden />
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">
                &ldquo;{t.textEn}&rdquo;
              </p>
              <p className="font-arabic mt-2 text-sm text-muted-foreground" dir="rtl">
                {t.textAr}
              </p>
              <footer className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">Member since {t.memberSince}</p>
                </div>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-primary">
                  {t.branch.toUpperCase()}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
