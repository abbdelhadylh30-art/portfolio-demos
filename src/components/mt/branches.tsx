'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/mt/booking-context'
import { useUiStore } from '@/lib/mt-store'
import type { BranchDto } from '@/lib/mt-data'
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  CalendarSearch,
  Sparkles,
} from 'lucide-react'

function socialHref(handle: string | null) {
  if (!handle) return null
  if (handle.startsWith('@')) return `https://instagram.com/${handle.slice(1)}`
  if (handle.startsWith('fb.com/')) return `https://${handle}`
  return handle
}

export function Branches({ branches }: { branches: BranchDto[] }) {
  const { openBooking } = useBooking()
  const setScheduleBranch = useUiStore((s) => s.setScheduleBranch)

  function viewSchedule(slug: string) {
    setScheduleBranch(slug)
    document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="branches" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-3"
        >
          <p className="font-arabic text-lg font-semibold text-primary" dir="rtl">
            أربعة فروع.. معبد واحد
          </p>
          <h2 className="font-display text-5xl tracking-wide sm:text-6xl">
            ONE TEMPLE. <span className="text-primary">FOUR BRANCHES.</span>
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Every branch, address, phone and social page in one place — so you stop
            bouncing between four scattered pages just to find where to train tonight.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {branches.map((b, i) => (
            <motion.article
              key={b.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative flex flex-col rounded-xl border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(255,77,28,0.12)] ${
                b.isFlagship ? 'border-primary/50' : 'border-border'
              }`}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl tracking-wide">{b.name}</h3>
                  <p className="font-arabic text-sm text-muted-foreground" dir="rtl">
                    {b.nameAr}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {b.isFlagship && (
                    <Badge className="bg-primary text-primary-foreground">
                      <Sparkles className="mr-1 h-3 w-3" aria-hidden />
                      FLAGSHIP
                    </Badge>
                  )}
                  {b.slug === 'dokki' && (
                    <Badge variant="outline" className="border-primary/50 text-primary">
                      NEW — OPENING
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-3 text-sm">
                <p className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>{b.address}</span>
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>
                    Daily {b.opensAt} — {b.closesAt}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <a
                    href={`tel:${b.phone.replace(/\s/g, '')}`}
                    className="font-medium text-foreground hover:text-primary"
                  >
                    {b.phone}
                  </a>
                </p>

                <div className="flex items-center gap-2 pt-1">
                  {socialHref(b.instagram ?? null) && (
                    <a
                      href={socialHref(b.instagram ?? null) as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${b.name} Instagram`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      <Instagram className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                  {socialHref(b.facebook ?? null) && (
                    <a
                      href={socialHref(b.facebook ?? null) as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${b.name} Facebook`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      <Facebook className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                  <a
                    href={`https://wa.me/${b.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${b.name} WhatsApp`}
                    className="flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-[#25D366]/60 hover:text-[#25D366]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                    WhatsApp
                  </a>
                </div>
              </div>

              <Button
                variant="outline"
                className="mt-4 w-full border-primary/40 font-semibold hover:bg-primary/10 hover:text-primary"
                onClick={() => viewSchedule(b.slug)}
              >
                <CalendarSearch className="mr-2 h-4 w-4" aria-hidden />
                View schedule
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
