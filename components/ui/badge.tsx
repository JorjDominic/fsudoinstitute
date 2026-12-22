import type { ReactNode } from 'react'

const tones = {
  gold: 'bg-gold/30 text-ink border border-gold/60',
  violet: 'bg-lavender text-brand border border-lilac/40',
  green: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
  red: 'bg-red-50 text-error border border-red-200',
  neutral: 'bg-slate-100 text-slate-700 border border-slate-200',
  amber: 'bg-amber-50 text-amber-900 border border-amber-200',
}

export function Badge({
  children,
  tone = 'violet',
  className = '',
}: {
  children: ReactNode
  tone?: keyof typeof tones
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
