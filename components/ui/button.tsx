import type { ComponentProps } from 'react'

const variants = {
  primary:
    'bg-brand text-white shadow-[0_10px_22px_-10px_rgb(113_54_208/0.6)] hover:bg-[#5e27b8] hover:text-white',
  secondary:
    'border border-line bg-white text-plum hover:border-lilac hover:text-brand',
  dark: 'bg-ink text-white hover:bg-plum',
  danger:
    'border border-error/25 bg-red-50 text-error hover:border-error/50 hover:bg-red-100/70',
}

export function buttonStyles(variant: keyof typeof variants = 'primary') {
  return `motion-button inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.625rem] px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]}`
}

export function Button({
  variant,
  className = '',
  type = 'button',
  ...props
}: ComponentProps<'button'> & { variant?: keyof typeof variants }) {
  return (
    <button
      type={type}
      className={`${buttonStyles(variant)} ${className}`}
      {...props}
    />
  )
}
