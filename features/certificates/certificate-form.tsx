'use client'

import { ArrowLeft, Check, Layers, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState, type FormEvent } from 'react'
import { AdminPageHeader } from '@/components/ui/admin-page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { CertificateCanvas } from './certificate-canvas'
import { useInstitute } from './institute-state'
import { generateCertificateId } from './sample-data'
import type { CertificateRecord } from './types'

export function CertificateForm({
  mode,
  certificateId,
  initialId,
}: {
  mode: 'create' | 'edit'
  certificateId?: string
  initialId?: string
}) {
  const router = useRouter()
  const {
    activeTemplate,
    getCertificateById,
    getTemplateById,
    createCertificate,
    updateCertificate,
  } = useInstitute()

  const existing =
    mode === 'edit' && certificateId
      ? getCertificateById(decodeURIComponent(certificateId))
      : undefined

  const today = new Date().toISOString().slice(0, 10)

  const [id, setId] = useState<string>(() =>
    existing ? existing.id : initialId || generateCertificateId()
  )
  const [internName, setInternName] = useState(existing?.internName ?? '')
  const [program, setProgram] = useState(
    existing?.program ?? 'Full-Stack Web Engineering Intern'
  )
  const [hours, setHours] = useState(String(existing?.hours ?? 480))
  const [startDate, setStartDate] = useState(existing?.startDate ?? '2026-06-08')
  const [endDate, setEndDate] = useState(existing?.endDate ?? '2026-09-04')
  const [issuedDate, setIssuedDate] = useState(existing?.issuedDate ?? today)
  const [signatoryName, setSignatoryName] = useState(
    existing?.signatoryName ?? 'Authorized Signatory'
  )
  const [signatoryTitle, setSignatoryTitle] = useState(
    existing?.signatoryTitle ?? 'Program Director'
  )
  const [error, setError] = useState('')

  // Each certificate keeps the template version it was issued with
  const boundTemplate = useMemo(() => {
    if (existing) return getTemplateById(existing.templateId)
    return activeTemplate
  }, [existing, getTemplateById, activeTemplate])

  if (mode === 'edit' && !existing) {
    return (
      <div className="admin-page-motion space-y-6">
        <Link href="/admin/dashboard" className="back-link">
          <ArrowLeft size={16} aria-hidden /> Back to certificates
        </Link>
        <Card className="p-8 text-center">
          <h1>Certificate not found</h1>
          <p className="mt-2 text-sm text-muted">
            The certificate you tried to edit could not be found in this session.
          </p>
        </Card>
      </div>
    )
  }

  const previewRecord: CertificateRecord = {
    id,
    internName: internName.trim() || 'Intern Full Name',
    program: program.trim() || 'OJT Program Title',
    hours: Number(hours) || 0,
    startDate,
    endDate,
    issuedDate,
    signatoryName: signatoryName.trim() || 'Authorized Signatory',
    signatoryTitle: signatoryTitle.trim() || 'Program Lead, FSudoLab',
    status: existing?.status ?? 'verified',
    templateId: boundTemplate.id,
    templateVersion: boundTemplate.version,
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!internName.trim() || !program.trim() || !signatoryName.trim()) {
      setError('Please fill in intern name, OJT program, and signatory name.')
      return
    }
    const parsedHours = Number(hours)
    if (!Number.isFinite(parsedHours) || parsedHours <= 0) {
      setError('Enter a valid positive number of hours completed.')
      return
    }

    setError('')
    if (mode === 'create') {
      createCertificate({
        ...previewRecord,
        internName: internName.trim(),
        program: program.trim(),
        hours: parsedHours,
        signatoryName: signatoryName.trim(),
        signatoryTitle: signatoryTitle.trim(),
      })
    } else if (existing) {
      updateCertificate(existing.id, {
        internName: internName.trim(),
        program: program.trim(),
        hours: parsedHours,
        startDate,
        endDate,
        issuedDate,
        signatoryName: signatoryName.trim(),
        signatoryTitle: signatoryTitle.trim(),
      })
    }

    router.push('/admin/dashboard')
  }

  return (
    <div className="admin-page-motion space-y-6">
      <Link href="/admin/dashboard" className="back-link">
        <ArrowLeft size={16} aria-hidden /> Back to certificates
      </Link>

      <AdminPageHeader
        title={mode === 'create' ? 'Issue' : 'Edit'}
        accent={mode === 'create' ? 'Certificate.' : `${existing?.id}.`}
        description={
          mode === 'create'
            ? 'Complete the OJT intern details below. A random Certificate ID is generated automatically and rendered live.'
            : 'Update certificate details while preserving its original Certificate ID and issued template version.'
        }
      />

      <div className="admin-detail-grid items-start gap-6">
        {/* Form Card */}
        <Card className="p-5 sm:p-6">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Randomly generated ID & Template Version */}
            <div className="rounded-xl border border-line bg-canvas p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                    Certificate ID
                  </p>
                  <p className="mt-1 font-mono text-base font-semibold text-ink">
                    {id}
                  </p>
                </div>
                {mode === 'create' && (
                  <Button
                    variant="secondary"
                    onClick={() => setId(generateCertificateId())}
                    className="!min-h-9 !px-3.5 text-xs"
                  >
                    <RefreshCw size={14} aria-hidden /> Regenerate ID
                  </Button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3 text-xs text-muted">
                <Layers size={14} className="text-brand" aria-hidden />
                <span>
                  {mode === 'create' ? 'Issuing with active template:' : 'Locked to issued template:'}
                </span>
                <Badge tone="violet">
                  {boundTemplate.version} · {boundTemplate.name}
                </Badge>
              </div>
            </div>

            <Input
              id="intern-name"
              label="Intern full name"
              value={internName}
              onChange={(e) => setInternName(e.target.value)}
              placeholder="e.g. Clara Mendoza"
              required
            />

            <Input
              id="program"
              label="OJT program / track"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              placeholder="e.g. Full-Stack Web Engineering OJT"
              required
            />

            <div className="admin-form-grid">
              <Input
                id="hours"
                label="Hours completed"
                type="number"
                min={1}
                step={1}
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                required
              />
              <Input
                id="issued-date"
                label="Issue date"
                type="date"
                value={issuedDate}
                onChange={(e) => setIssuedDate(e.target.value)}
                required
              />
            </div>

            <div className="admin-form-grid">
              <Input
                id="start-date"
                label="Training start date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
              <Input
                id="end-date"
                label="Training end date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>

            <div className="admin-form-grid">
              <Input
                id="signatory-name"
                label="Signatory name"
                value={signatoryName}
                onChange={(e) => setSignatoryName(e.target.value)}
                placeholder="e.g. Elena Vance"
                required
              />
              <Input
                id="signatory-title"
                label="Signatory title"
                value={signatoryTitle}
                onChange={(e) => setSignatoryTitle(e.target.value)}
                placeholder="e.g. Head of Engineering, FSudoLab"
                required
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-error">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
              <Link
                href="/admin/dashboard"
                className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-muted hover:text-ink"
              >
                Cancel
              </Link>
              <Button type="submit">
                <Check size={16} aria-hidden />
                <span>
                  {mode === 'create' ? 'Issue Certificate' : 'Save Changes'}
                </span>
              </Button>
            </div>
          </form>
        </Card>

        {/* Live Preview Panel */}
        <div className="space-y-3 lg:sticky lg:top-24">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base">Live Preview</h2>
            <Badge tone="violet">Template {boundTemplate.version}</Badge>
          </div>
          <CertificateCanvas
            certificate={previewRecord}
            template={boundTemplate}
          />
          <p className="text-xs leading-relaxed text-muted">
            Preview reflects exact field positions from{' '}
            <strong className="text-ink">{boundTemplate.name}</strong>. Future
            template changes will not alter this certificate once issued.
          </p>
        </div>
      </div>
    </div>
  )
}
