import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { PublicNavbar } from './public-navbar'

const companyUrl = 'https://fsudolab.com/'

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-canvas">
      <PublicNavbar />

      <div className="flex-1">{children}</div>

      <footer className="no-print mt-auto border-t border-white/10 bg-ink text-sm text-[#f4effa]/80">
        <div className="careers-wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="font-heading text-base font-semibold tracking-tight text-[#f4effa]">
              FSudoInstitute <span className="text-gold">·</span> OJT Certificate Registry
            </p>
            <p className="text-xs leading-relaxed text-[#f4effa]/70">
              Certificates verify completion of company-supervised on-the-job training
              at FSudoLab. They are internal industry training records and do not
              represent government licensing or academic institutional accreditation.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-[#f4effa]/80"
          >
            <Link href="/" className="hover:text-gold hover:underline">
              Certificate Search
            </Link>
            <span aria-hidden className="text-white/25">
              ·
            </span>
            <a
              href={companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-gold hover:underline"
            >
              fsudolab.com <ArrowUpRight size={12} aria-hidden />
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
