'use client'

import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileX2,
  Search,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CertificateCanvas } from '@/features/certificates/certificate-canvas'
import { useInstitute } from '@/features/certificates/institute-state'
import {
  formatDateRange,
  formatDisplayDate,
} from '@/features/certificates/sample-data'
import styles from './verify-landing.module.css'

export function VerificationResult({ rawId }: { rawId: string }) {
  const router = useRouter()
  const { getCertificateById, getTemplateById } = useInstitute()
  const decodedId = decodeURIComponent(rawId).trim()
  const certificate = getCertificateById(decodedId)
  const [retryId, setRetryId] = useState('')
  const [downloadNote, setDownloadNote] = useState('')

  function handleRetry(event: FormEvent) {
    event.preventDefault()
    const trimmed = retryId.trim()
    if (!trimmed) return
    router.push(`/verify/${encodeURIComponent(trimmed)}`)
  }

  function handleDownloadPdf() {
    setDownloadNote('Opening print / Save as PDF dialog...')
    window.print()
    window.setTimeout(() => setDownloadNote(''), 3500)
  }

  // State: ID Not Found
  if (!certificate) {
    return (
      <main className="min-h-svh bg-canvas pt-28 pb-20 sm:pt-36">
        <div className="careers-wrap">
          <div className="mb-10 flex items-center justify-between gap-4 border-b border-ink/10 pb-3.5 text-xs font-mono tracking-[0.16em] text-muted uppercase">
            <Link
              href="/"
              className="back-link font-sans text-sm normal-case tracking-normal"
            >
              <ArrowLeft size={16} aria-hidden /> Back to search
            </Link>
            <span className="hidden items-center gap-2 sm:inline-flex">
              REGISTRY LOOKUP
              <span className={styles.crosshair} />
            </span>
          </div>

          <div className="careers-enter-scale mx-auto max-w-2xl py-6 text-center sm:py-10">
            <div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl border border-ink/10 bg-white text-muted shadow-xs">
              <FileX2 size={26} aria-hidden />
            </div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-muted uppercase">
              ID Not Found
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl">
              No record matches <span className="text-brand">that ID.</span>
            </h1>
            <p className="mx-auto mt-3.5 max-w-md text-sm leading-relaxed text-plum sm:text-base">
              We could not find a certificate for{' '}
              <code className="rounded bg-white px-2 py-0.5 font-mono text-xs font-semibold text-ink ring-1 ring-ink/12">
                {decodedId}
              </code>{' '}
              in the FSudoLab OJT registry. Check for typos or try another ID
              below.
            </p>

            <form
              onSubmit={handleRetry}
              className="mx-auto mt-8 max-w-lg text-left"
            >
              <div className={styles.searchBar}>
                <div className="flex flex-1 items-center gap-3 px-2 sm:px-0">
                  <Search size={18} className="shrink-0 text-muted" aria-hidden />
                  <input
                    type="text"
                    value={retryId}
                    onChange={(e) => setRetryId(e.target.value)}
                    placeholder="Try another Certificate ID"
                    aria-label="Certificate ID"
                    className={styles.searchInput}
                  />
                </div>
                <button type="submit" className={styles.searchBtn}>
                  <span>Search</span>
                  <ArrowRight size={15} aria-hidden />
                </button>
              </div>
            </form>

            <p className="mt-6 text-xs text-muted">
              Try a sample ID:{' '}
              <Link
                href="/verify/DEMO-2026-V2A8K4"
                className="font-mono font-semibold text-brand hover:underline"
              >
                DEMO-2026-V2A8K4
              </Link>{' '}
              (Verified) ·{' '}
              <Link
                href="/verify/DEMO-2026-REVOKED"
                className="font-mono font-semibold text-error hover:underline"
              >
                DEMO-2026-REVOKED
              </Link>{' '}
              (Revoked)
            </p>
          </div>
        </div>
      </main>
    )
  }

  const template = getTemplateById(certificate.templateId)
  const isRevoked = certificate.status === 'revoked'

  return (
    <main className="min-h-svh bg-canvas pt-28 pb-20 sm:pt-36">
      <div className="careers-wrap">
        {/* Top Archival Drafting Strip */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-4">
          <Link href="/" className="back-link">
            <ArrowLeft size={16} aria-hidden /> Search another certificate
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            {downloadNote && (
              <span className="text-xs font-medium text-brand">
                {downloadNote}
              </span>
            )}
            <Button
              onClick={handleDownloadPdf}
              disabled={isRevoked}
              title={
                isRevoked
                  ? 'Revoked certificates cannot be downloaded as valid PDFs'
                  : 'Download or print certificate as PDF'
              }
            >
              <Download size={16} aria-hidden />
              <span>Download PDF</span>
            </Button>
          </div>
        </div>

        {/* Editorial Status Header */}
        <div className="careers-enter no-print mb-9 flex flex-col gap-4 border-b border-ink/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              {isRevoked ? (
                <Badge tone="red">
                  <AlertOctagon size={13} aria-hidden /> Revoked
                </Badge>
              ) : (
                <Badge tone="green">
                  <CheckCircle2 size={13} aria-hidden /> Verified
                </Badge>
              )}
              <span className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">
                {certificate.id} · Template {certificate.templateVersion}
              </span>
            </div>

            <h1 className="text-3xl tracking-[-0.04em] sm:text-[2.65rem]">
              {certificate.internName}{' '}
              <span className={isRevoked ? 'text-error' : 'text-brand'}>
                {isRevoked ? '— Revoked.' : '— Verified.'}
              </span>
            </h1>

            {isRevoked ? (
              <p role="alert" className="mt-2.5 max-w-2xl text-sm leading-relaxed text-error">
                Revoked on{' '}
                <strong>{formatDisplayDate(certificate.revokedAt ?? '')}</strong>.{' '}
                {certificate.revokedReason ||
                  'This certificate is no longer valid for verification.'}
              </p>
            ) : (
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-plum sm:text-base">
                Confirmed active in the FSudoLab OJT certificate registry.
                Rendered using the exact layout ({template.version}) it was
                issued with.
              </p>
            )}
          </div>
        </div>

        {/* Certificate Sheet + Archival Ledger Metadata */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:items-start">
          <div className="print-certificate-stage careers-enter-scale">
            <div className="relative">
              <div
                className="no-print pointer-events-none absolute inset-2.5 -right-2.5 -bottom-2.5 rounded-xl border border-ink/10 bg-white/60"
                aria-hidden="true"
              />
              <div className="relative">
                <CertificateCanvas
                  certificate={certificate}
                  template={template}
                />
              </div>
            </div>
            <p className="no-print mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-muted">
              <span className="font-mono uppercase tracking-wider text-ink">
                Template {template.version}
              </span>
              <span>{template.name}</span>
            </p>
          </div>

          {/* Hairline Editorial Ledger */}
          <aside
            className="no-print careers-enter"
            style={{ ['--enter-delay' as string]: '100ms' }}
          >
            <p className="mb-3 font-mono text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              Record Details
            </p>
            <dl className="divide-y divide-ink/10 border-y border-ink/10 text-sm">
              <div className="py-3.5">
                <dt className="text-xs font-medium text-muted">Intern</dt>
                <dd className="mt-1 font-heading text-base font-semibold text-ink">
                  {certificate.internName}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-muted">OJT Role</dt>
                <dd className="mt-1 font-semibold text-ink">
                  {certificate.program}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 py-3.5">
                <div>
                  <dt className="text-xs font-medium text-muted">Hours</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {certificate.hours} hours
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-muted">Issued</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {formatDisplayDate(certificate.issuedDate)}
                  </dd>
                </div>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-muted">
                  Training Period
                </dt>
                <dd className="mt-1 font-semibold text-ink">
                  {formatDateRange(certificate.startDate, certificate.endDate)}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-muted">Signatory</dt>
                <dd className="mt-1 font-semibold text-ink">
                  {certificate.signatoryName}
                </dd>
                <dd className="text-xs text-muted">
                  {certificate.signatoryTitle}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-muted">
                  Certificate ID
                </dt>
                <dd className="mt-1 font-mono font-semibold text-ink">
                  {certificate.id}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              This record documents completion of company-supervised OJT
              training at FSudoLab and does not imply government or academic
              accreditation.
            </p>
          </aside>
        </div>
      </div>
    </main>
  )
}
