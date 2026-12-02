'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useBooking } from '@/components/mt/booking-context'
import { BRAND } from '@/lib/mt-constants'
import { Dumbbell, Menu, Flame } from 'lucide-react'

const NAV_LINKS = [
  { href: '#branches', label: 'Branches' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#pt', label: 'PT' },
  { href: '#ladies', label: 'Ladies' },
  { href: '#reviews', label: 'Reviews' },
]

export function Navbar() {
  const { openBooking } = useBooking()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-border bg-background/85 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Muscle Temple Club home">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-[0_0_18px_rgba(255,77,28,0.45)]">
            <Dumbbell className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-xl leading-none tracking-wider">
            MUSCLE TEMPLE
            <span className="block text-[10px] font-sans font-semibold tracking-[0.28em] text-muted-foreground">
              CLUB — CAIRO
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => openBooking({ goal: 'trial' })}
            className="h-10 hidden font-bold tracking-wide shadow-[0_0_20px_rgba(255,77,28,0.35)] sm:inline-flex"
          >
            <Flame className="mr-1.5 h-4 w-4" aria-hidden />
            Book Free Trial
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-popover">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl tracking-wider">
                  {BRAND.short} MENU
                </SheetTitle>
              </SheetHeader>
              <div className="mt-2 flex flex-col gap-1 px-4">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                  >
                    {l.label}
                  </a>
                ))}
                <Button
                  onClick={() => {
                    setMobileOpen(false)
                    openBooking({ goal: 'trial' })
                  }}
                  className="mt-4 h-12 font-bold tracking-wide"
                >
                  <Flame className="mr-1.5 h-4 w-4" aria-hidden />
                  Book Free Trial
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
