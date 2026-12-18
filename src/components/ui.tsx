import React from 'react'
import { AlertTriangle, Check, X } from 'lucide-react'

export const cls = {
  card: 'rounded-2xl border border-[#EAEAEA] bg-white shadow-card',
  modalCard: 'w-full rounded-2xl border border-[#EFEFEF] bg-white p-6 shadow-modal',
  btnDark: 'rounded-lg bg-[#171717] font-medium text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-[#E5E5E5] disabled:text-[#A3A3A3]',
  btnGhost: 'rounded-lg border border-[#E5E5E5] bg-white font-medium text-[#141414] transition hover:bg-[#FAFAFA]',
  input: 'w-full rounded-lg border px-3.5 py-2.5 text-[13px] text-[#141414] outline-none placeholder:text-[#A3A3A3]',
}

export function Modal({
  open,
  onClose,
  maxWidth = 'max-w-[420px]',
  children,
}: {
  open: boolean
  onClose?: () => void
  maxWidth?: string
  children: React.ReactNode
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      {onClose && <div className="fixed inset-0" onClick={onClose} />}
      <div className={`relative z-10 w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-modal`}>
        {children}
      </div>
    </div>
  )
}

export function ModalHeader({
  title,
  subtitle,
  onClose,
}: {
  title: string
  subtitle?: string
  onClose: () => void
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="text-[16px] font-semibold text-[#141414]">{title}</h3>
        {subtitle && <p className="mt-0.5 text-[12px] text-[#737373]">{subtitle}</p>}
      </div>
      <button type="button" onClick={onClose} aria-label="Close" className="text-[#8C8C8C] hover:text-[#141414]">
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export function FieldError({ message }: { message: string }) {
  if (!message) return null
  return (
    <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#EF4444]">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  )
}

export function Toast({ message }: { message: string }) {
  if (!message) return null
  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2 text-[12px] font-medium text-white shadow-lg">
        <Check className="h-3.5 w-3.5" />
        <span>{message}</span>
      </div>
    </div>
  )
}
