'use client'

import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Brand } from './brand'

const companyUrl = 'https://fsudolab.com/'

export function PublicNavbar() {
  const [onDark, setOnDark] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const prevYRef = useRef(0)
  const dirAccumRef = useRef(0)

  useEffect(() => {
    prevYRef.current = window.scrollY
    dirAccumRef.current = 0

    const updateNav = () => {
      const y = Math.max(0, window.scrollY)
      const darkSection = document.getElementById('how-it-works')
      const darkTop = darkSection
        ? darkSection.getBoundingClientRect().top <= 88
        : false
      setOnDark(darkTop)

      const hero = document.getElementById('verify')
      const passedHero = hero
        ? hero.getBoundingClientRect().bottom <= 100
        : y > 120

      const step = y - prevYRef.current
      prevYRef.current = y

      if (!passedHero || y <= 80) {
        dirAccumRef.current = 0
        setIsHidden(false)
        return
      }

      if (step === 0) return

      if (
        (step > 0 && dirAccumRef.current < 0) ||
        (step < 0 && dirAccumRef.current > 0)
      ) {
        dirAccumRef.current = 0
      }
      dirAccumRef.current += step

      if (dirAccumRef.current >= 14) {
        setIsHidden(true)
        dirAccumRef.current = 0
      } else if (dirAccumRef.current <= -10) {
        setIsHidden(false)
        dirAccumRef.current = 0
      }
    }

    updateNav()
    window.addEventListener('scroll', updateNav, { passive: true })
    window.addEventListener('resize', updateNav, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateNav)
      window.removeEventListener('resize', updateNav)
    }
  }, [])

  return (
    <header className="careers-wrap no-print pointer-events-none fixed inset-x-0 top-4 z-50 sm:top-6">
      <nav
        aria-label="Main"
        data-dark={onDark ? 'true' : 'false'}
        data-hidden={isHidden ? 'true' : 'false'}
        className="lg-nav pointer-events-auto flex min-w-0 items-center justify-between gap-2 rounded-full px-4 py-2 max-[380px]:gap-1 max-[380px]:px-3 sm:px-7"
      >
        <Brand inverted={onDark} />
        <div className="flex min-w-0 items-center gap-2.5 max-[380px]:gap-1 sm:gap-7">
          <a
            href={companyUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Main site"
            className={`group inline-flex min-h-10 shrink-0 items-center justify-center gap-1 text-xs font-medium transition-colors max-[380px]:size-9 sm:text-[15px] ${
              onDark
                ? 'text-[#f4effa]/90 hover:text-white'
                : 'text-plum hover:text-brand'
            }`}
          >
            <span className="max-[380px]:sr-only">Main site</span>
            <ArrowUpRight
              size={14}
              aria-hidden
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:size-[15px]"
            />
          </a>
        </div>
      </nav>
    </header>
  )
}
