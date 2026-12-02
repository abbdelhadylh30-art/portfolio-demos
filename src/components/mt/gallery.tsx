'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const ZONES = [
  {
    src: '/mt/images/strength.png',
    alt: 'Heavy dumbbell rack and loaded barbell in the Iron Paradise strength zone',
    title: 'IRON PARADISE',
    ar: 'قسم الحديد',
    note: 'Full free-weight floor, racks & platforms',
  },
  {
    src: '/mt/images/boxing.png',
    alt: 'Boxing bags and ring ropes in the Combat Zone',
    title: 'COMBAT ZONE',
    ar: 'ساحة القتال',
    note: 'Ring, bags & pads for Beast Box and Muay Thai',
  },
  {
    src: '/mt/images/spin.png',
    alt: 'Rows of spin bikes under red neon lighting in the Spin Storm studio',
    title: 'SPIN STORM STUDIO',
    ar: 'استوديو السبين',
    note: 'Neon-lit cycling room, 45-minute war',
  },
  {
    src: '/mt/images/studio.png',
    alt: 'Group class studio with athletes training with kettlebells',
    title: 'CLASS STUDIO',
    ar: 'قسم الكلاسات',
    note: 'HIIT, cross training, Zumba & mobility',
  },
]

export function Gallery() {
  return (
    <section id="facilities" className="scroll-mt-20 border-y border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-arabic text-lg font-semibold text-primary" dir="rtl">
            جوه المعبد
          </p>
          <h2 className="mt-1 font-display text-5xl tracking-wide sm:text-6xl">
            INSIDE <span className="text-primary">THE TEMPLE</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ZONES.map((z, i) => (
            <motion.figure
              key={z.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border"
            >
              <Image
                src={z.src}
                alt={z.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-xl tracking-wide">{z.title}</p>
                <p className="font-arabic text-sm text-primary" dir="rtl">
                  {z.ar}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{z.note}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
