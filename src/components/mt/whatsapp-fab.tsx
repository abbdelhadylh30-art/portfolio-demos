'use client'

import { waLink } from '@/lib/mt-constants'
import { MessageCircle } from 'lucide-react'

export function WhatsAppFab() {
  return (
    <a
      href={waLink(
        '201112459417',
        'Hi Muscle Temple! I want to ask about memberships and free trials.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Muscle Temple on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-[0_4px_24px_rgba(37,211,102,0.45)] transition-transform hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  )
}
