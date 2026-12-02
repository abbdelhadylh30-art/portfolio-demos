'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useBooking } from '@/components/mt/booking-context'
import { useUiStore } from '@/lib/mt-store'
import type { BranchDto, ClassDto } from '@/lib/mt-data'
import { DAYS, CATEGORIES, CATEGORY_COLORS, INTENSITY_DOTS } from '@/lib/mt-constants'
import { Clock, User, Flame, Camera, Armchair } from 'lucide-react'

export function Schedule({
  branches,
  classes,
}: {
  branches: BranchDto[]
  classes: ClassDto[]
}) {
  const { openBooking } = useBooking()
  const branchSlug = useUiStore((s) => s.scheduleBranch)
  const setScheduleBranch = useUiStore((s) => s.setScheduleBranch)
  const [day, setDay] = useState<number>(new Date().getDay())
  const [category, setCategory] = useState<string>('ALL')

  const branch = branches.find((b) => b.slug === branchSlug) ?? branches[0]

  const dayClasses = useMemo(() => {
    return classes
      .filter((c) => c.branchSlug === branchSlug && c.day === day)
      .filter((c) => category === 'ALL' || c.category === category)
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
  }, [classes, branchSlug, day, category])

  const weeklyCount = useMemo(
    () => classes.filter((c) => c.branchSlug === branchSlug).length,
    [classes, branchSlug]
  )

  return (
    <section id="schedule" className="scroll-mt-20 border-y border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="font-arabic text-lg font-semibold text-primary" dir="rtl">
            جدول الحصص — كل الفروع في مكان واحد
          </p>
          <h2 className="mt-1 font-display text-5xl tracking-wide sm:text-6xl">
            THIS WEEK <span className="text-primary">AT THE TEMPLE</span>
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Live schedules for all four branches — no more screenshot-hunting through
            Instagram stories. Filter, pick a slot, reserve in seconds.
          </p>
        </motion.div>

        {/* Branch tabs */}
        <Tabs value={branchSlug} onValueChange={setScheduleBranch} className="w-full">
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-secondary/50 p-1 sm:flex-nowrap">
            {branches.map((b) => (
              <TabsTrigger
                key={b.slug}
                value={b.slug}
                className="flex-1 whitespace-nowrap px-4 py-2.5 font-display text-base tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {b.name.toUpperCase()}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Day pills */}
        <div className="mt-5 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Day of week">
          {DAYS.map((d) => (
            <button
              key={d.index}
              role="tab"
              aria-selected={day === d.index}
              onClick={() => setDay(d.index)}
              className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                day === d.index
                  ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_14px_rgba(255,77,28,0.3)]'
                  : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {d.short}
              <span className="ml-2 hidden font-arabic text-xs opacity-70 sm:inline" dir="rtl">
                {d.ar}
              </span>
            </button>
          ))}
          <span className="ml-auto hidden text-xs text-muted-foreground sm:block">
            {weeklyCount} slots this week at {branch?.name}
          </span>
        </div>

        {/* Category filters */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              aria-pressed={category === c.key}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category === c.key
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Class cards */}
        <div className="mt-6">
          {dayClasses.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-12 text-center">
              <p className="font-display text-2xl text-muted-foreground">NO CLASSES THIS DAY</p>
              <p className="mt-2 font-arabic text-muted-foreground" dir="rtl">
                مفيش حصص اليوم — جرب يوم تاني أو فرع تاني
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Rest days build beasts too. Try another day or branch above.
              </p>
            </div>
          ) : (
            <div className="grid max-h-[560px] grid-cols-1 gap-4 overflow-y-auto pr-2 custom-scrollbar md:grid-cols-2 xl:grid-cols-3">
              {dayClasses.map((c, i) => {
                const dots = INTENSITY_DOTS[c.intensity] ?? 2
                const almostFull = c.spotsLeft <= 4
                return (
                  <motion.article
                    key={c.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
                    className={`flex flex-col rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 ${
                      c.ladiesOnly ? 'border-rose-400/30' : 'border-border'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl tracking-wide">{c.name}</h3>
                        <p className="font-arabic text-sm text-muted-foreground" dir="rtl">
                          {c.nameAr}
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wider ${
                          CATEGORY_COLORS[c.category] ?? 'border-border text-muted-foreground'
                        }`}
                      >
                        {c.category}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-primary" aria-hidden />
                        {c.startTime} — {c.endTime}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-primary" aria-hidden />
                        {c.coach}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1" aria-label={`Intensity: ${c.intensity}`}>
                        {[1, 2, 3, 4].map((d) => (
                          <Flame
                            key={d}
                            className={`h-3.5 w-3.5 ${
                              d <= dots ? 'text-primary fill-primary/30' : 'text-muted-foreground/30'
                            }`}
                            aria-hidden
                          />
                        ))}
                        <span className="ml-1.5 text-[10px] font-bold tracking-wider text-muted-foreground">
                          {c.intensity}
                        </span>
                      </div>
                      {c.ladiesOnly && (
                        <Badge variant="outline" className="border-rose-400/50 text-rose-300">
                          LADIES ONLY
                        </Badge>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                      <span
                        className={`flex items-center gap-1.5 text-xs font-semibold ${
                          almostFull ? 'text-destructive' : 'text-muted-foreground'
                        }`}
                      >
                        <Armchair className="h-3.5 w-3.5" aria-hidden />
                        {almostFull ? `Only ${c.spotsLeft} spots left!` : `${c.spotsLeft} of ${c.capacity} spots left`}
                      </span>
                      <Button
                        size="sm"
                        onClick={() =>
                          openBooking({
                            branchSlug: c.branchSlug,
                            goal: 'trial',
                            preferredDay: DAYS[day].en,
                            preferredTime: c.startTime,
                            note: `Reserve my spot: ${c.name} — ${DAYS[day].en} at ${c.startTime} with ${c.coach}.`,
                          })
                        }
                        className="h-8 px-4 text-xs font-bold"
                      >
                        RESERVE
                      </Button>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          <Camera className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          <span>
            Every slot above is live data from the club&apos;s weekly program — updated
            here first, before it hits the stories.
          </span>
        </div>
      </div>
    </section>
  )
}
