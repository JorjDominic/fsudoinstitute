'use client'

import {
  AlertOctagon,
  CheckCircle2,
  ChevronDown,
  Download,
  FileCheck2,
  Layers,
  Search,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import styles from './verify-landing.module.css'

const STEPS = [
  {
    num: '01',
    title: 'Find the Certificate ID',
    body: 'Locate the Certificate ID printed in the bottom margin of the certificate (for example, FSI-2026-XXXXXX).',
    details: [
      'Each ID is randomly generated when the certificate is issued.',
      'Case-insensitive lookup — hyphens are preserved for readability.',
    ],
  },
  {
    num: '02',
    title: 'Check the status',
    body: 'See right away whether the certificate is verified or revoked, along with the intern name, role, hours, and dates.',
    details: [
      'Verified records show completed hours, training period, and signatory.',
      'Revoked records display the revocation date and disable PDF export.',
    ],
  },
  {
    num: '03',
    title: 'View and download',
    body: 'View the certificate in the layout it was issued with and download a PDF copy while it is active.',
    details: [
      'Older certificates retain their original template version even when designs update.',
      'Formatted for clean landscape printing and Save-as-PDF export.',
    ],
  },
]

const FAQS = [
  {
    q: 'Are FSudoLab OJT certificates government- or school-accredited?',
    a: 'No. These certificates are issued internally by FSudoLab to document completion of company-supervised on-the-job training (OJT). They do not represent government licensing or accredited academic credentials.',
  },
  {
    q: 'Why does an older certificate look different from a newer one?',
    a: 'Every certificate is permanently tied to the template version it was issued with. When FSudoLab publishes a new certificate design, previously issued certificates remain unchanged.',
  },
  {
    q: 'What should I do if a Certificate ID is not found or marked revoked?',
    a: 'Double-check the ID for typos (especially similar characters like 0/O or 1/I). If a certificate was revoked due to a correction or reissuance, ask the intern for their updated Certificate ID.',
  },
]

export function HowItWorksScrolly() {
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const items = stepRefs.current.filter(Boolean) as HTMLLIElement[]
    if (items.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'))
            if (!Number.isNaN(idx)) setActiveStep(idx)
          }
        }
      },
      {
        rootMargin: '-30% 0px -42% 0px',
        threshold: 0.15,
      }
    )

    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="how-it-works" className={styles.obsidianLedger}>
      <div className="careers-wrap py-24 sm:py-32">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className={styles.fsMarker}>How it works</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.04em] !text-[#f4effa]">
              Search FSudoLab OJT certificates.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#f4effa]/82 lg:pb-1">
            Employers, school OJT coordinators, and interns can check any issued
            certificate in seconds with no account required.
          </p>
        </div>

        {/* Natural-scroll Steps on the left + Sticky Companion Preview on the right */}
        <div className="mt-16 grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <ol className="divide-y divide-white/12 border-y border-white/12">
            {STEPS.map((step, index) => {
              const isActive = activeStep === index
              return (
                <li
                  key={step.num}
                  ref={(el) => {
                    stepRefs.current[index] = el
                  }}
                  data-step-index={index}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-10 bottom-10 left-0 w-[2px] rounded-full bg-[#e8bc7c] transition-all duration-500 ease-[var(--ease-careers)] ${
                      isActive
                        ? 'scale-y-100 opacity-100'
                        : 'scale-y-0 opacity-0'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    onMouseEnter={() => setActiveStep(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group flex w-full items-start gap-5 py-12 text-left transition-[opacity,transform] duration-500 ease-[var(--ease-careers)] sm:py-16 ${
                      isActive
                        ? 'translate-x-3 opacity-100'
                        : 'translate-x-0 opacity-50 hover:opacity-90'
                    }`}
                  >
                    <span
                      className={`font-mono text-2xl font-semibold tracking-tight transition-colors duration-400 sm:text-3xl ${
                        isActive ? 'text-[#e8bc7c]' : 'text-[#f4effa]/45'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl !text-[#f4effa] sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#f4effa]/85 sm:text-base">
                        {step.body}
                      </p>
                      <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#f4effa]/72 sm:text-sm">
                        {step.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c7b3fa]"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                </li>
              )
            })}
          </ol>

          {/* Sticky Companion Visual Stage */}
          <div className="lg:sticky lg:top-32">
            <div className={styles.scrollyStage}>
              {/* Stage 0: Find the Certificate ID */}
              <div
                className={`${styles.scrollySlide} ${
                  activeStep === 0 ? styles.scrollySlideActive : ''
                }`}
                aria-hidden={activeStep !== 0}
              >
                <div className="flex items-center justify-between border-b border-white/12 pb-3 font-mono text-[11px] tracking-[0.18em] text-[#e8bc7c] uppercase">
                  <span>Step 01 · Certificate ID</span>
                  <Search size={14} aria-hidden />
                </div>
                <div className="mt-6 rounded-xl border border-white/14 bg-white/6 p-5">
                  <div className="space-y-2.5 opacity-45">
                    <div className="mx-auto h-2 w-28 rounded bg-white/40" />
                    <div className="mx-auto h-3.5 w-48 rounded bg-white/60" />
                    <div className="mx-auto h-2 w-40 rounded bg-white/30" />
                  </div>
                  <div className="mt-7 flex items-center justify-between gap-3 rounded-lg border border-[#e8bc7c]/60 bg-[#2f1d4c]/90 px-4 py-3 shadow-[0_0_24px_-6px_rgba(232,188,124,0.45)]">
                    <span className="font-mono text-xs text-[#f4effa]/70">
                      CREDENTIAL ID:
                    </span>
                    <span className="font-mono text-sm font-semibold tracking-wider text-[#e8bc7c]">
                      FSI-2026-XXXXXX
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#f4effa]/75">
                  Every issued certificate carries a unique randomly generated
                  code in the footer margin.
                </p>
              </div>

              {/* Stage 1: Check the status */}
              <div
                className={`${styles.scrollySlide} ${
                  activeStep === 1 ? styles.scrollySlideActive : ''
                }`}
                aria-hidden={activeStep !== 1}
              >
                <div className="flex items-center justify-between border-b border-white/12 pb-3 font-mono text-[11px] tracking-[0.18em] text-[#e8bc7c] uppercase">
                  <span>Step 02 · Status Check</span>
                  <FileCheck2 size={14} aria-hidden />
                </div>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        size={20}
                        className="shrink-0 text-emerald-300"
                        aria-hidden
                      />
                      <div>
                        <p className="font-heading text-sm font-semibold text-white">
                          Verified
                        </p>
                        <p className="text-xs text-[#f4effa]/78">
                          Active record · 480 hours · Role &amp; dates shown
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <AlertOctagon
                        size={20}
                        className="shrink-0 text-rose-300"
                        aria-hidden
                      />
                      <div>
                        <p className="font-heading text-sm font-semibold text-white">
                          Revoked
                        </p>
                        <p className="text-xs text-[#f4effa]/78">
                          Clearly flagged invalid with revocation date
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#f4effa]/75">
                  Instant status lookup with intern details, supervised hours,
                  and authorized signatory.
                </p>
              </div>

              {/* Stage 2: View and download */}
              <div
                className={`${styles.scrollySlide} ${
                  activeStep === 2 ? styles.scrollySlideActive : ''
                }`}
                aria-hidden={activeStep !== 2}
              >
                <div className="flex items-center justify-between border-b border-white/12 pb-3 font-mono text-[11px] tracking-[0.18em] text-[#e8bc7c] uppercase">
                  <span>Step 03 · View &amp; PDF</span>
                  <Download size={14} aria-hidden />
                </div>
                <div className="mt-6 rounded-xl border border-white/14 bg-white/6 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-heading text-base font-semibold text-white">
                        Original Layout Preserved
                      </p>
                      <p className="mt-1 text-xs text-[#f4effa]/78">
                        Renders with the exact template version it was issued
                        under.
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#c7b3fa]/35 bg-[#7136d0]/30 px-3 py-1 font-mono text-xs font-semibold text-[#f4effa]">
                      <Layers size={12} aria-hidden /> v2.0
                    </span>
                  </div>
                  <div className="mt-5 flex items-center justify-between rounded-lg bg-[#7136d0] px-4 py-2.5 text-xs font-semibold text-white">
                    <span>Ready for landscape PDF export</span>
                    <Download size={14} aria-hidden />
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#f4effa]/75">
                  Active certificates can be saved or printed directly as a
                  clean landscape PDF.
                </p>
              </div>
            </div>

            {/* Subtle step indicator dots below the companion stage */}
            <div className="mt-4 flex items-center justify-between px-1 font-mono text-xs text-[#f4effa]/65">
              <span>Step 0{activeStep + 1} of 03</span>
              <div className="flex items-center gap-1.5">
                {STEPS.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    aria-label={`Preview step ${s.num}`}
                    onClick={() => setActiveStep(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeStep === idx
                        ? 'w-6 bg-[#e8bc7c]'
                        : 'w-1.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Common Questions (FAQ) */}
        <div className="mt-24 grid gap-8 border-t border-white/12 pt-14 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className={styles.fsMarker}>FAQ</p>
            <h3 className="mt-4 text-2xl !text-[#f4effa] sm:text-3xl">
              Common questions.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#f4effa]/75">
              Quick answers for OJT coordinators, employers, and interns
              checking a record.
            </p>
          </div>
          <div className="divide-y divide-white/12 border-y border-white/12">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-[#f4effa] transition-colors hover:text-[#c7b3fa] sm:text-lg">
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden
                    className="shrink-0 text-[#e8bc7c] transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#f4effa]/80 sm:text-[15px]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Editorial Institute Colophon */}
        <div className="mt-16 grid gap-4 border-t border-[#e8bc7c]/30 pt-8 md:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] md:gap-10">
          <p className="font-heading text-sm font-semibold tracking-[0.12em] text-[#e8bc7c] uppercase">
            About these certificates
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-[#f4effa]/82">
            Certificates in this registry are issued internally by FSudoLab to
            document completion of company-supervised on-the-job training (OJT).
            They are not government licenses, statutory certifications, or
            accredited academic credentials.
          </p>
        </div>
      </div>
    </section>
  )
}
