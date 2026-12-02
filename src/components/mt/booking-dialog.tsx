'use client'

import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DAYS } from '@/lib/mt-constants'
import { waLink } from '@/lib/mt-constants'
import type { BranchDto } from '@/lib/mt-data'
import { Loader2, CheckCircle2, MessageCircle, XCircle } from 'lucide-react'

export type BookingPrefill = {
  branchSlug?: string
  goal?: string
  preferredDay?: string
  preferredTime?: string
  note?: string
}

const TIME_WINDOWS = [
  { key: 'Morning (07:00-11:00)', label: 'Morning', ar: 'الصبح' },
  { key: 'Midday (11:00-16:00)', label: 'Midday', ar: 'الضهر' },
  { key: 'Evening (17:00-21:00)', label: 'Evening', ar: 'بالليل' },
  { key: 'Night (21:00-00:00)', label: 'Night', ar: 'بالليل متأخر' },
]

const GOALS = [
  { key: 'trial', label: 'Free trial session' },
  { key: 'membership', label: 'New membership' },
  { key: 'pt', label: 'Personal training' },
  { key: 'ladies', label: 'Ladies pre-sale' },
]

const PHONE_RE = /^(\+20|0020|0)?1[0125]\d{8}$/

type SuccessPayload = {
  reference: string
  booking: {
    name: string
    branch: string
    goal: string
    preferredDay: string
    preferredTime: string
  }
  whatsapp: string
}

export function BookingDialog({
  open,
  onOpenChange,
  prefill,
  branches,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  prefill: BookingPrefill
  branches: BranchDto[]
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [branchSlug, setBranchSlug] = useState('nasr-city')
  const [goal, setGoal] = useState('trial')
  const [preferredDay, setPreferredDay] = useState('Sunday')
  const [preferredTime, setPreferredTime] = useState(TIME_WINDOWS[2].key)
  const [message, setMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState<SuccessPayload | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  // Apply prefill each time the dialog opens
  useEffect(() => {
    if (!open) return
    setSuccess(null)
    setFormError(null)
    setFieldErrors({})
    if (prefill.branchSlug) setBranchSlug(prefill.branchSlug)
    if (prefill.goal) setGoal(prefill.goal)
    if (prefill.preferredDay) setPreferredDay(prefill.preferredDay)
    if (prefill.preferredTime) setPreferredTime(prefill.preferredTime)
    setMessage(prefill.note ?? '')
  }, [open, prefill])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFormError(null)
    setFieldErrors({})

    const errors: Record<string, string> = {}
    if (name.trim().length < 2) errors.name = 'Tell us your name, beast.'
    if (!PHONE_RE.test(phone.trim()))
      errors.phone = 'Enter a valid Egyptian mobile (e.g. 0101 234 5678).'
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)
    try {
      const res = await fetch('/api/mt-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          branchSlug,
          goal,
          preferredDay,
          preferredTime,
          message: message.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors)
        setFormError(data?.error ?? 'Something went wrong. Try again.')
        return
      }
      setSuccess(data as SuccessPayload)
    } catch {
      setFormError('Network error — check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const waText = success
    ? `Muscle Temple — booking confirmation ${success.reference}. Name: ${success.booking.name}. Branch: ${success.booking.branch}. ${success.booking.goal} on ${success.booking.preferredDay}, ${success.booking.preferredTime}.`
    : ''

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[92vh] overflow-y-auto custom-scrollbar sm:max-w-lg border-border bg-popover"
      >
        {success ? (
          <div className="py-2">
            <DialogHeader>
              <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
                <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden />
              </div>
              <DialogTitle className="font-display text-center text-3xl tracking-wide">
                BOOKED. SEE YOU IN THE TEMPLE.
              </DialogTitle>
              <DialogDescription className="text-center font-arabic text-base" dir="rtl">
                حجزك اتسجل. هنتواصل معاك على واتساب خلال ساعتين للتأكيد.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 space-y-2 rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Reference</span>
                <span className="font-mono font-bold text-primary">{success.reference}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">{success.booking.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Branch</span>
                <span className="font-medium">{success.booking.branch}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Goal</span>
                <span className="font-medium capitalize">{success.booking.goal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">When</span>
                <span className="font-medium">
                  {success.booking.preferredDay} · {success.booking.preferredTime}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <Button asChild className="h-11 bg-[#25D366] font-semibold text-black hover:bg-[#25D366]/90">
                <a
                  href={waLink(success.whatsapp, waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" aria-hidden />
                  Confirm now on WhatsApp
                </a>
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Show your reference at the front desk. No DM hunting required.
              </p>
              <Button variant="outline" className="h-10" onClick={() => onOpenChange(false)}>
                Close
              </Button>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-3xl tracking-wide">
                BOOK YOUR SPOT
                <span className="ml-3 font-arabic text-lg font-semibold text-primary" dir="rtl">
                  احجز مكانك
                </span>
              </DialogTitle>
              <DialogDescription>
                Zero DMs. Fill this in and we confirm on WhatsApp within 2 hours.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-2 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="bk-name">Full name</Label>
                  <Input
                    id="bk-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ahmed Hassan"
                    autoComplete="name"
                  />
                  {fieldErrors.name && (
                    <p className="text-xs text-destructive">{fieldErrors.name}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="bk-phone">Mobile number</Label>
                  <Input
                    id="bk-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0101 234 5678"
                    autoComplete="tel"
                  />
                  {fieldErrors.phone && (
                    <p className="text-xs text-destructive">{fieldErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Branch</Label>
                  <Select value={branchSlug} onValueChange={setBranchSlug}>
                    <SelectTrigger aria-label="Branch">
                      <SelectValue placeholder="Pick a branch" />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map((b) => (
                        <SelectItem key={b.slug} value={b.slug}>
                          {b.name}
                          {b.isFlagship ? ' (Flagship)' : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>I want to</Label>
                  <Select value={goal} onValueChange={setGoal}>
                    <SelectTrigger aria-label="Goal">
                      <SelectValue placeholder="Pick a goal" />
                    </SelectTrigger>
                    <SelectContent>
                      {GOALS.map((g) => (
                        <SelectItem key={g.key} value={g.key}>
                          {g.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Preferred day</Label>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preferred day">
                  {DAYS.map((d) => (
                    <button
                      key={d.index}
                      type="button"
                      onClick={() => setPreferredDay(d.en)}
                      aria-pressed={preferredDay === d.en}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        preferredDay === d.en
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                      }`}
                    >
                      {d.short}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Preferred time</Label>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preferred time">
                  {TIME_WINDOWS.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setPreferredTime(t.key)}
                      aria-pressed={preferredTime === t.key}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        preferredTime === t.key
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bk-message">Anything we should know? (optional)</Label>
                <Textarea
                  id="bk-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Reserve my spot in Spin Storm — Tuesday 20:30"
                  rows={2}
                />
              </div>

              {formError && (
                <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{formError}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="h-12 w-full text-base font-bold tracking-wide"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden />
                    SENDING...
                  </>
                ) : (
                  'CONFIRM BOOKING'
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
