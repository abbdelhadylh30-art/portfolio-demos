'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { BookingDialog, type BookingPrefill } from '@/components/mt/booking-dialog'
import type { BranchDto } from '@/lib/mt-data'

type BookingContextValue = {
  openBooking: (prefill?: BookingPrefill) => void
}

const BookingContext = createContext<BookingContextValue>({
  openBooking: () => {},
})

export function useBooking() {
  return useContext(BookingContext)
}

export function BookingProvider({
  children,
  branches,
}: {
  children: React.ReactNode
  branches: BranchDto[]
}) {
  const [open, setOpen] = useState(false)
  const [prefill, setPrefill] = useState<BookingPrefill>({})

  const openBooking = useCallback((p?: BookingPrefill) => {
    setPrefill(p ?? {})
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ openBooking }), [openBooking])

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog
        open={open}
        onOpenChange={setOpen}
        prefill={prefill}
        branches={branches}
      />
    </BookingContext.Provider>
  )
}
