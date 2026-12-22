'use client'

import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const heading = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={heading}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto max-h-[90dvh] w-[min(92vw,34rem)] rounded-panel border border-line bg-white p-6 text-plum shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-[2px] sm:p-8"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <h2 id={heading} className="text-xl text-ink">
          {title}
        </h2>
        <button
          type="button"
          className="-m-2 rounded-full p-2 text-muted transition-colors hover:bg-lavender hover:text-ink"
          aria-label="Close"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  )
}
