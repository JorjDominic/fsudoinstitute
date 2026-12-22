import type { ComponentProps } from 'react'

export function Card({ className = '', ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={`min-w-0 rounded-2xl border border-ink/10 bg-white shadow-[0_10px_30px_-22px_rgb(11_9_18/0.14)] ${className}`}
      {...props}
    />
  )
}
