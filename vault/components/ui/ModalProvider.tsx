'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { ContactModal } from './ContactModal'
import type { ContactInput } from '@/lib/validations'

type ModalType = ContactInput['type']

interface ModalCtx {
  openContact: (type?: ModalType) => void
  closeContact: () => void
}

const Ctx = createContext<ModalCtx | null>(null)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState<ModalType>('investor')

  const openContact = useCallback((t: ModalType = 'investor') => {
    setType(t)
    setOpen(true)
  }, [])

  const closeContact = useCallback(() => setOpen(false), [])

  return (
    <Ctx.Provider value={{ openContact, closeContact }}>
      {children}
      <ContactModal open={open} onClose={closeContact} defaultType={type} />
    </Ctx.Provider>
  )
}

export function useContactModal() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useContactModal must be used inside ModalProvider')
  return ctx
}
