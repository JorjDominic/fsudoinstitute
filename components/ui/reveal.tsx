'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 12,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px 8% 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const style: CSSProperties = {
    ['--reveal-y' as string]: `${y}px`,
    transitionDelay: visible ? `${delay}ms` : '0ms',
  }

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      style={style}
      className={`careers-reveal ${className}`}
    >
      {children}
    </div>
  )
}
