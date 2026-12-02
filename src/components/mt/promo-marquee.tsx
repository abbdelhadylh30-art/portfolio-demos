import { Flame, BadgePercent, Dumbbell, Users } from 'lucide-react'

const ITEMS = [
  { icon: Flame, text: 'BLACK FRIDAY 2026 — LIVE NOW' },
  { icon: BadgePercent, text: '0% INTEREST' },
  { icon: BadgePercent, text: '0% ADMIN FEES' },
  { icon: Dumbbell, text: '10% OFF PERSONAL TRAINING' },
  { icon: Users, text: 'LADIES PRE-SALE OPEN' },
  { icon: Flame, text: 'LIMITED SUBSCRIPTIONS — 4 BRANCHES' },
]

export function PromoMarquee() {
  const strip = (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((item, i) => (
        <span
          key={i}
          className="flex items-center gap-2 px-6 text-sm font-bold tracking-wider text-primary-foreground"
        >
          <item.icon className="h-4 w-4 text-primary-foreground/90" aria-hidden />
          {item.text}
          <span className="ml-4 font-arabic text-base font-semibold text-primary-foreground/70" dir="rtl">
            العروض شغالة
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div
      className="relative overflow-hidden border-y border-primary/40 bg-gradient-to-r from-[#2a0d05] via-[#3d1206] to-[#2a0d05] py-2.5"
      role="marquee"
      aria-label="Black Friday 2026 offers: 0% interest, 0% admin fees, 10% off personal training, ladies pre-sale"
    >
      <div className="animate-marquee flex w-max">
        {strip}
        {strip}
      </div>
    </div>
  )
}
