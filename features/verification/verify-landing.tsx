'use client'

import { ArrowRight, CheckCircle2, Search, ShieldAlert } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent,
} from 'react'
import { CertificateCanvas } from '@/features/certificates/certificate-canvas'
import { useInstitute } from '@/features/certificates/institute-state'
import { SPECIMEN_SAMPLE } from '@/features/certificates/sample-data'
import { HowItWorksScrolly } from './how-it-works-scrolly'
import styles from './verify-landing.module.css'

// Demo-only sample IDs — remove this list and the inline hint row for production.
const SAMPLE_IDS = [
  { id: 'DEMO-2026-V2A8K4', label: 'Verified' },
  { id: 'DEMO-2026-REVOKED', label: 'Revoked' },
]

export function VerifyLanding() {
  const router = useRouter()
  const { activeTemplate, getCertificateById } = useInstitute()
  const [certId, setCertId] = useState('')
  const [error, setError] = useState('')
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false })

  const trimmedInput = certId.trim()
  const liveMatch = trimmedInput.length >= 6 ? getCertificateById(trimmedInput) : undefined

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!trimmedInput) {
      setError('Enter a Certificate ID to search.')
      return
    }
    setError('')
    router.push(`/verify/${encodeURIComponent(trimmedInput)}`)
  }

  function handleSheetMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
      active: true,
    })
  }

  function resetSheetTilt() {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false })
  }

  const sheetStyle = {
    ['--rx' as string]: `${tilt.rx.toFixed(2)}deg`,
    ['--ry' as string]: `${tilt.ry.toFixed(2)}deg`,
    ['--mx' as string]: `${tilt.mx.toFixed(1)}%`,
    ['--my' as string]: `${tilt.my.toFixed(1)}%`,
    ['--sheen-o' as string]: tilt.active ? 1 : 0,
  } as CSSProperties

  return (
    <main>
      {/* Full-Screen Editorial Verification Desk */}
      <section id="verify" className={styles.hero}>
        <div className={styles.heroAtmosphere} aria-hidden="true" />

        <div className={`careers-wrap ${styles.draftingFrame}`}>
          {/* Top hairline drafting rule with corner registration crosshairs */}
          <div
            aria-hidden="true"
            className="hidden items-center justify-between gap-4 border-b border-ink/10 pb-3 text-[11px] font-mono tracking-[0.18em] text-muted uppercase sm:flex"
          >
            <span className="inline-flex items-center gap-2.5">
              <span className={styles.crosshair} />
              FSUDOLAB · OJT CREDENTIAL REGISTRY
            </span>
            <span className="inline-flex items-center gap-2.5">
              PUBLIC CERTIFICATE SEARCH
              <span className={styles.crosshair} />
            </span>
          </div>

          {/* Center Monumental Split: Editorial Typography + Tactile Certificate Sheet */}
          <div className="my-auto grid items-center gap-12 py-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
            <div>
              <h1
                style={{ ['--enter-delay' as string]: '50ms' }}
                className="careers-enter text-[clamp(2.85rem,5.5vw,4.9rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-ink"
              >
                Certificate
                <br />
                <span className="text-brand">Search.</span>
              </h1>

              <p
                style={{ ['--enter-delay' as string]: '120ms' }}
                className="careers-enter mt-5 max-w-md text-base leading-relaxed text-plum sm:text-lg"
              >
                Look up completed OJT hours, training dates, and current status
                for internship certificates issued by FSudoLab.
              </p>

              {/* Monumental Bordered Search Bar */}
              <form
                onSubmit={handleSubmit}
                noValidate
                style={{ ['--enter-delay' as string]: '180ms' }}
                className="careers-enter mt-8 max-w-xl"
              >
                <label htmlFor="certificate-id" className="sr-only">
                  Certificate ID
                </label>
                <div className={styles.searchBar}>
                  <div className="flex flex-1 items-center gap-3 px-2 sm:px-0">
                    <Search
                      size={20}
                      className="shrink-0 text-muted"
                      aria-hidden
                    />
                    <input
                      id="certificate-id"
                      name="certificateId"
                      type="text"
                      value={certId}
                      onChange={(e) => {
                        setCertId(e.target.value)
                        if (error) setError('')
                      }}
                      placeholder="Enter Certificate ID (e.g. FSI-2026-XXXXXX)"
                      autoComplete="off"
                      spellCheck={false}
                      aria-invalid={!!error}
                      className={styles.searchInput}
                    />
                  </div>
                  <button type="submit" className={styles.searchBtn}>
                    <span>Search</span>
                    <ArrowRight size={16} aria-hidden />
                  </button>
                </div>

                {/* Live instant match feedback as you type */}
                {liveMatch && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-ink/10 bg-white/80 px-3.5 py-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-ink">
                      {liveMatch.status === 'verified' ? (
                        <CheckCircle2
                          size={15}
                          className="text-emerald-700"
                          aria-hidden
                        />
                      ) : (
                        <ShieldAlert
                          size={15}
                          className="text-error"
                          aria-hidden
                        />
                      )}
                      <span>
                        Record found: <strong>{liveMatch.internName}</strong> (
                        {liveMatch.status === 'verified' ? 'Verified' : 'Revoked'})
                      </span>
                    </span>
                    <Link
                      href={`/verify/${encodeURIComponent(liveMatch.id)}`}
                      className="font-semibold text-brand hover:underline"
                    >
                      Open record →
                    </Link>
                  </div>
                )}

                {error && (
                  <p role="alert" className="mt-2.5 text-sm font-medium text-error">
                    {error}
                  </p>
                )}
              </form>

              {/* Demo-only helper line — remove for production */}
              <p
                style={{ ['--enter-delay' as string]: '230ms' }}
                className="careers-enter mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted"
              >
                <span>Try a sample ID:</span>
                {SAMPLE_IDS.map((sample) => (
                  <Link
                    key={sample.id}
                    href={`/verify/${encodeURIComponent(sample.id)}`}
                    className="font-mono font-semibold text-brand hover:underline"
                  >
                    {sample.id}{' '}
                    <span className="font-sans font-normal text-muted">
                      ({sample.label})
                    </span>
                  </Link>
                ))}
              </p>
            </div>

            {/* Right: Tactile 3D-Tilting Physical Sample Certificate Sheet */}
            <div
              style={{ ['--enter-delay' as string]: '140ms' }}
              className={`careers-enter-scale ${styles.sheetStage}`}
            >
              <div
                onPointerMove={handleSheetMove}
                onPointerLeave={resetSheetTilt}
                style={sheetStyle}
                className={styles.sheetPlate}
              >
                <div className={styles.sheetShadow} aria-hidden="true" />
                <div className={styles.sheetBacking} aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[0.65rem]">
                  <CertificateCanvas
                    certificate={SPECIMEN_SAMPLE}
                    template={activeTemplate}
                    specimen
                    className="pointer-events-none"
                  />
                  <div className={styles.sheetSheen} aria-hidden="true" />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-muted">
                <span className="font-mono uppercase tracking-wider text-ink">
                  Sample layout
                </span>
                <span>For illustration only · Not a real record</span>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Index Rule + Scroll Cue */}
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-5">
            <dl className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                  Issuing Studio
                </dt>
                <dd className="mt-0.5 font-heading text-sm font-semibold text-ink">
                  FSudoLab · Studio for Digital Innovation
                </dd>
              </div>
              <div className="hidden h-7 w-px bg-ink/12 sm:block" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                  Credential Scope
                </dt>
                <dd className="mt-0.5 font-heading text-sm font-semibold text-ink">
                  Company-Supervised OJT
                </dd>
              </div>
            </dl>

            <a
              href="#how-it-works"
              className="hidden items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-plum uppercase transition-colors hover:text-brand sm:inline-flex"
            >
              <span>How it works</span>
              <span className={styles.scrollCueLine} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Pinned Scrollytelling "How it works" Section */}
      <HowItWorksScrolly />
    </main>
  )
}
