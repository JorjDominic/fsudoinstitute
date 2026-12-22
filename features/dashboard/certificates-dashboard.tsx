'use client'

import {
  Ban,
  CheckCircle2,
  ExternalLink,
  FilePlus2,
  Pencil,
  RotateCcw,
} from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { AdminPageHeader } from '@/components/ui/admin-page-header'
import { Badge } from '@/components/ui/badge'
import { Button, buttonStyles } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/modal'
import { Select } from '@/components/ui/select'
import { Table } from '@/components/ui/table'
import { useInstitute } from '@/features/certificates/institute-state'
import { formatDateRange } from '@/features/certificates/sample-data'
import type { CertificateRecord } from '@/features/certificates/types'

export function CertificatesDashboard() {
  const {
    certificates,
    activeTemplate,
    revokeCertificate,
    restoreCertificate,
    resetDemoData,
  } = useInstitute()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'verified' | 'revoked'>(
    'all'
  )
  const [revokingTarget, setRevokingTarget] = useState<CertificateRecord | null>(
    null
  )
  const [revokeReason, setRevokeReason] = useState('')

  const verifiedCount = certificates.filter((c) => c.status === 'verified').length
  const revokedCount = certificates.filter((c) => c.status === 'revoked').length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return certificates.filter((cert) => {
      if (statusFilter !== 'all' && cert.status !== statusFilter) return false
      if (!q) return true
      return (
        cert.internName.toLowerCase().includes(q) ||
        cert.id.toLowerCase().includes(q) ||
        cert.program.toLowerCase().includes(q) ||
        cert.templateVersion.toLowerCase().includes(q)
      )
    })
  }, [certificates, query, statusFilter])

  function confirmRevoke() {
    if (!revokingTarget) return
    revokeCertificate(revokingTarget.id, revokeReason)
    setRevokingTarget(null)
    setRevokeReason('')
  }

  return (
    <div className="admin-page-motion space-y-6">
      <AdminPageHeader
        title="OJT"
        accent="Certificates."
        description="Search issued completion certificates, check status, edit details, or revoke records."
        action={
          <Link href="/admin/certificates/new" className={buttonStyles('primary')}>
            <FilePlus2 size={17} aria-hidden />
            <span>Issue Certificate</span>
          </Link>
        }
      />

      {/* Archival Hairline Metrics Strip (no generic 4-card KPI grid) */}
      <dl
        aria-label="Registry summary"
        className="admin-metrics border-b border-ink/10 pb-6"
      >
        <div className="pr-4">
          <dt className="font-mono text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
            Total Issued
          </dt>
          <dd className="mt-1.5 font-heading text-3xl font-semibold text-ink">
            {certificates.length}
          </dd>
        </div>
        <div className="border-l border-ink/10 pl-4">
          <dt className="font-mono text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
            Verified
          </dt>
          <dd className="mt-1.5 font-heading text-3xl font-semibold text-emerald-700">
            {verifiedCount}
          </dd>
        </div>
        <div className="border-l border-ink/10 pl-4">
          <dt className="font-mono text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
            Revoked
          </dt>
          <dd className="mt-1.5 font-heading text-3xl font-semibold text-error">
            {revokedCount}
          </dd>
        </div>
        <div className="border-l border-ink/10 pl-4">
          <dt className="font-mono text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
            Active Template
          </dt>
          <dd className="mt-1.5 font-heading text-3xl font-semibold text-brand">
            {activeTemplate.version}
          </dd>
        </div>
      </dl>

      {/* Search & Filter Card */}
      <Card className="p-4 sm:p-5">
        <div className="admin-filter-grid items-end">
          <Input
            id="cert-search"
            label="Search certificates"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by intern name, Certificate ID, or program..."
          />
          <Select
            id="cert-status"
            label="Status"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | 'verified' | 'revoked')
            }
          >
            <option value="all">All statuses</option>
            <option value="verified">Verified</option>
            <option value="revoked">Revoked</option>
          </Select>
        </div>
      </Card>

      {/* Certificates Table */}
      <Table
        label="Issued OJT certificates"
        columns={[
          'Intern & Program',
          'Certificate ID',
          'Hours & Dates',
          'Status',
          'Actions',
        ]}
      >
        {filtered.length === 0 ? (
          <tr>
            <td colSpan={5} className="py-10 text-center text-sm text-muted">
              No certificates match your current search or status filter.
            </td>
          </tr>
        ) : (
          filtered.map((cert) => {
            const isRevoked = cert.status === 'revoked'
            return (
              <tr key={cert.id}>
                <td data-label="Intern & Program">
                  <p className="font-semibold text-ink">{cert.internName}</p>
                  <p className="mt-0.5 text-xs text-muted">{cert.program}</p>
                </td>
                <td data-label="Certificate ID">
                  <p className="font-mono text-xs font-semibold text-ink">
                    {cert.id}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Template {cert.templateVersion}
                  </p>
                </td>
                <td data-label="Hours & Dates">
                  <p className="font-medium text-ink">{cert.hours} hrs</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {formatDateRange(cert.startDate, cert.endDate)}
                  </p>
                </td>
                <td data-label="Status">
                  <Badge tone={isRevoked ? 'red' : 'green'}>
                    {isRevoked ? (
                      <>
                        <Ban size={12} aria-hidden /> Revoked
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={12} aria-hidden /> Verified
                      </>
                    )}
                  </Badge>
                </td>
                <td data-label="Actions">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/verify/${encodeURIComponent(cert.id)}`}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-plum transition-colors hover:border-lilac hover:text-brand"
                    >
                      <ExternalLink size={13} aria-hidden /> View
                    </Link>
                    <Link
                      href={`/admin/certificates/${encodeURIComponent(cert.id)}/edit`}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-plum transition-colors hover:border-lilac hover:text-brand"
                    >
                      <Pencil size={13} aria-hidden /> Edit
                    </Link>
                    {isRevoked ? (
                      <button
                        type="button"
                        onClick={() => restoreCertificate(cert.id)}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
                      >
                        <RotateCcw size={13} aria-hidden /> Restore
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setRevokingTarget(cert)
                          setRevokeReason('')
                        }}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-error/25 bg-red-50 px-3 text-xs font-semibold text-error transition-colors hover:bg-red-100/80"
                      >
                        <Ban size={13} aria-hidden /> Revoke
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )
          })
        )}
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted">
        <p>
          Showing {filtered.length} of {certificates.length} sample certificates.
          Changes persist locally in your browser.
        </p>
        <button
          type="button"
          onClick={resetDemoData}
          className="font-semibold text-brand hover:underline"
        >
          Reset sample data
        </button>
      </div>

      {/* Revoke Confirmation Modal */}
      <Modal
        open={!!revokingTarget}
        onClose={() => setRevokingTarget(null)}
        title="Revoke certificate"
      >
        {revokingTarget && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-plum">
              Revoking{' '}
              <strong className="font-mono text-ink">{revokingTarget.id}</strong>{' '}
              for <strong className="text-ink">{revokingTarget.internName}</strong>{' '}
              will immediately mark it as{' '}
              <strong className="text-error">Revoked</strong> on the public
              verification page and disable PDF download.
            </p>
            <Input
              id="revoke-reason"
              label="Reason for revocation (optional)"
              value={revokeReason}
              onChange={(e) => setRevokeReason(e.target.value)}
              placeholder="e.g. Incorrect hours recorded; superseded by reissued record"
            />
            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <Button variant="secondary" onClick={() => setRevokingTarget(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={confirmRevoke}>
                <Ban size={15} aria-hidden /> Confirm Revoke
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
