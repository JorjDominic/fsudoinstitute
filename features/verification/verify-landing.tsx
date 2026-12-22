'use client'

import { ArrowRight, CheckCircle2, Search, ShieldAlert } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { CertificateCanvas } from '@/features/certificates/certificate-canvas'
import { useInstitute } from '@/features/certificates/institute-state'
import { SPECIMEN_SAMPLE } from '@/features/certificates/sample-data'
import { HowItWorksScrolly } from './how-it-works-scrolly'
import styles from './verify-landing.module.css'

const IS_DEV = process.env.NODE_ENV === 'development'

const SAMPLE_IDS = [
  { id: 'DEMO-2026-V2A8K4', label: 'Verified' },
  { id: 'DEMO-2026-REVOKED', label: 'Revoked' },
]

function ConcentricSealLinework() {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={styles.sealLinework}
    >
      <circle cx="210" cy="210" r="198" stroke="currentColor" strokeWidth="0.9" />
      <circle
        cx="210"
        cy="210"
        r="176"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeDasharray="3 6"
      />
      <circle cx="210" cy="210" r="144" stroke="currentColor" strokeWidth="0.8" />
      <circle
        cx="210"
        cy="210"
        r="108"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 5"
      />
      <circle cx="210" cy="210" r="68" stroke="currentColor" strokeWidth="0.75" />
    </svg>
  )
}

function CornerGoldSeal() {
  const points: string[] = []
  const scallops = 14
  for (let i = 0; i < scallops * 2; i += 1) {
    const angle = (i * Math.PI) / scallops - Math.PI / 2
    const r = i % 2 === 0 ? 30 : 26.5
    const x = 32 + r * Math.cos(angle)
    const y = 32 + r * Math.sin(angle)
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
  }
  const path = `${points.join(' ')} Z`

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={styles.goldSeal}
    >
      <defs>
        <linearGradient id="corner-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3d49f" />
          <stop offset="55%" stopColor="#e8bc7c" />
          <stop offset="100%" stopColor="#cfa05b" />
        </linearGradient>
      </defs>
      <path d={path} fill="url(#corner-gold)" stroke="#b88844" strokeWidth="1" />
      <circle
        cx="32"
        cy="32"
        r="21"
        fill="none"
        stroke="#fff6e6"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <circle
        cx="32"
        cy="32"
        r="16.5"
        fill="none"
        stroke="#8d652c"
        strokeWidth="0.8"
        strokeDasharray="2 2.5"
        strokeOpacity="0.55"
      />
      <path
        d="M32 23.5L34.1 29.9L40.5 32L34.1 34.1L32 40.5L29.9 34.1L23.5 32L29.9 29.9Z"
        fill="#fff8ec"
      />
    </svg>
  )
}

export function VerifyLanding() {
  const router = useRouter()
  const { activeTemplate, getCertificateById } = useInstitute()
  const [certId, setCertId] = useState('')
  const [error, setError] = useState('')

  const trimmedInput = certId.trim()
  const liveMatch =
    trimmedInput.length >= 6 ? getCertificateById(trimmedInput) : undefined

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!trimmedInput) {
      setError('Enter a Certificate ID to look up.')
      return
    }
    setError('')
    router.push(`/verify/${encodeURIComponent(trimmedInput)}`)
  }

  return (
    <main>
      {/* Full-Screen Centered "Records Counter" Hero */}
      <section id="verify" className={styles.hero}>
        <ConcentricSealLinework />
        <div className={styles.certGlow} aria-hidden="true" />

        <div className={`careers-wrap ${styles.heroInner}`}>
          <div className="my-auto flex w-full flex-col items-center">
            {/* Eyebrow */}
            <p className="mb-4 inline-flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase">
              <span className="inline-flex items-center gap-2 text-brand">
                <span
                  className="careers-pulse-dot size-2 rounded-full bg-brand ring-4 ring-brand/15"
                  aria-hidden
                />
                FSudoInstitute
              </span>
              <span className="text-plum/30" aria-hidden>
                /
              </span>
              <span className="text-careers-muted">
                OJT Certificate Registry
              </span>
            </p>

            {/* 1. Headline (upright Poppins, no cursive) */}
            <h1 className="text-[clamp(2.3rem,4.7vw,3.85rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">
              Certificate <span className="text-brand">Lookup.</span>
            </h1>

            {/* 2. Subtitle */}
            <p className="mt-3.5 max-w-lg text-base leading-relaxed text-plum sm:text-lg">
              Enter a certificate ID to verify an FSudoLab internship
              certificate.
            </p>

            {/* 3. Main focus: ID input + purple "Look up" button (max-width 640px) */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 w-full max-w-[640px] text-left"
            >
              <label htmlFor="certificate-id" className="sr-only">
                Certificate ID
              </label>
              <div className={styles.searchBar}>
                <div className="flex min-w-0 flex-1 items-center gap-3 px-2 sm:px-0">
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
                    placeholder="Certificate ID (e.g. FSI-2026-XXXXXX)"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={!!error}
                    className={styles.searchInput}
                  />
                </div>
                <button type="submit" className={styles.searchBtn}>
                  <span>Look up</span>
                  <ArrowRight size={16} aria-hidden />
                </button>
              </div>

              {liveMatch && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-ink/10 bg-white px-3.5 py-2 text-xs">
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

            {/* 4. Sample ID links, shown only in development */}
            {IS_DEV && (
              <p className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
                <span>Sample IDs:</span>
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
            )}
          </div>

          {/* 5. Physical fanned sample certificate peeking up from below */}
          <div className={styles.stackWrap}>
            <p className="mb-3 text-xs font-medium text-muted">
              Sample only. Not a real record.
            </p>
            <div className={styles.stackStage}>
              <div className={styles.backSheetLeft} aria-hidden="true" />
              <div className={styles.backSheetRight} aria-hidden="true" />
              <div className={styles.frontSheet}>
                <CornerGoldSeal />
                <CertificateCanvas
                  certificate={SPECIMEN_SAMPLE}
                  template={activeTemplate}
                  specimen
                  className="pointer-events-none !shadow-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Soft bottom fade blending the cropped ~35% into #F5F3EF */}
        <div className={styles.bottomFade} aria-hidden="true" />
      </section>

      {/* Existing "How it works" section preserved unchanged */}
      <HowItWorksScrolly />
    </main>
  )
}
