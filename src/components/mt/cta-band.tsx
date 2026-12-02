'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/mt/booking-context'
import { MAIN_PHONE, waLink } from '@/lib/mt-constants'
import { Flame, Phone, MessageCircle } from 'lucide-react'

export function CtaBand() {
  const { openBooking } = useBooking()

  return (
    <section className="relative overflow-hidden border-y border-primary/30 bg-gradient-to-br from-[#2a0d05] via-[#3d1206] to-[#1a0a04] py-16">
      <div
        className="animate-glow absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-[100px]"
        aria-hidden
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl px-4 text-center sm:px-6"
      >
        <p className="font-arabic text-xl font-semibold text-primary" dir="rtl">
          خلاص من الرسايل.. الحجز من الموقع في ثانية
        </p>
        <h2 className="mt-2 font-display text-5xl tracking-wide sm:text-7xl">
          STOP DMMING. <span className="text-primary">START LIFTING.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Free trial session at any of the four branches. Book in under a minute — we
          confirm on WhatsApp within 2 hours.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={() => openBooking({ goal: 'trial' })}
            className="h-13 h-12 px-8 text-base font-bold tracking-wide shadow-[0_0_30px_rgba(255,77,28,0.45)]"
          >
            <Flame className="mr-2 h-5 w-5" aria-hidden />
            BOOK FREE TRIAL
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-12 border-border bg-background/40 px-8 text-base font-semibold hover:bg-secondary/60"
          >
            <a href={`tel:${MAIN_PHONE.replace(/\s/g, '')}`}>
              <Phone className="mr-2 h-5 w-5" aria-hidden />
              {MAIN_PHONE}
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-12 border-[#25D366]/50 bg-background/40 px-8 text-base font-semibold text-[#25D366] hover:bg-[#25D366]/10"
          >
            <a
              href={waLink('201112459417', 'Hi Muscle Temple! I want to book a free trial session.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-5 w-5" aria-hidden />
              WhatsApp us
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
