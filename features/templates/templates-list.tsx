'use client'

import { CheckCircle2, Eye, Layers, Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { AdminPageHeader } from '@/components/ui/admin-page-header'
import { Badge } from '@/components/ui/badge'
import { Button, buttonStyles } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Modal } from '@/components/ui/modal'
import { CertificateCanvas } from '@/features/certificates/certificate-canvas'
import { useInstitute } from '@/features/certificates/institute-state'
import {
  formatDisplayDate,
  INITIAL_CERTIFICATES,
} from '@/features/certificates/sample-data'
import type { CertificateTemplate } from '@/features/certificates/types'

const PREVIEW_SAMPLE = INITIAL_CERTIFICATES[0]

export function TemplatesList() {
  const { templates, certificates, setActiveTemplate } = useInstitute()
  const [previewTemplate, setPreviewTemplate] =
    useState<CertificateTemplate | null>(null)

  const sortedTemplates = [...templates].reverse()

  return (
    <div className="admin-page-motion space-y-6">
      <AdminPageHeader
        title="Certificate"
        accent="Templates."
        description="Manage versioned certificate layouts. Activate a version for new certificates while keeping older versions intact for previously issued records."
        action={
          <Link
            href="/admin/templates/editor"
            className={buttonStyles('primary')}
          >
            <Plus size={17} aria-hidden />
            <span>New Template Version</span>
          </Link>
        }
      />

      {/* Version preservation colophon strip */}
      <div className="bg-ink-gradient flex flex-col gap-3 rounded-2xl p-5 text-[#f4effa] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-gold">
            <Layers size={18} aria-hidden />
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-[#f4effa]">
              Immutable Version History
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#f4effa]/78">
              Older template versions are always preserved. Switching the active
              template only applies to newly issued certificates.
            </p>
          </div>
        </div>
        <span className="shrink-0 font-mono text-xs font-semibold tracking-wider text-gold uppercase">
          {templates.length} versions stored
        </span>
      </div>

      {/* Template Version Cards */}
      <div className="grid gap-5 lg:grid-cols-2">
        {sortedTemplates.map((tpl) => {
          const issuedCount = certificates.filter(
            (c) => c.templateId === tpl.id
          ).length

          return (
            <Card
              key={tpl.id}
              className={`motion-card flex flex-col overflow-hidden ${
                tpl.isActive ? 'ring-2 ring-brand/35' : ''
              }`}
            >
              <div className="border-b border-line bg-canvas p-4">
                <CertificateCanvas
                  certificate={PREVIEW_SAMPLE}
                  template={tpl}
                  className="pointer-events-none"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg">{tpl.name}</h2>
                      <Badge tone={tpl.isActive ? 'green' : 'neutral'}>
                        {tpl.version}
                      </Badge>
                      {tpl.isActive && (
                        <Badge tone="violet">
                          <Sparkles size={11} aria-hidden /> Active
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {tpl.description}
                    </p>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-line bg-canvas p-3 text-xs">
                  <div>
                    <dt className="text-muted">Created</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {formatDisplayDate(tpl.createdAt)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Certificates Issued</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {issuedCount} {issuedCount === 1 ? 'record' : 'records'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Button
                    variant="secondary"
                    onClick={() => setPreviewTemplate(tpl)}
                    className="!min-h-10 !px-4 text-xs"
                  >
                    <Eye size={14} aria-hidden /> Preview
                  </Button>

                  {tpl.isActive ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 size={15} aria-hidden /> Active for new
                      certificates
                    </span>
                  ) : (
                    <Button
                      onClick={() => setActiveTemplate(tpl.id)}
                      className="!min-h-10 !px-4 text-xs"
                    >
                      Set as Active
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Full Preview Modal */}
      <Modal
        open={!!previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        title={
          previewTemplate
            ? `${previewTemplate.version} · ${previewTemplate.name}`
            : 'Template Preview'
        }
      >
        {previewTemplate && (
          <div className="space-y-4">
            <CertificateCanvas
              certificate={PREVIEW_SAMPLE}
              template={previewTemplate}
            />
            <p className="text-xs leading-relaxed text-muted">
              {previewTemplate.description}
            </p>
            <div className="flex justify-end gap-2">
              {!previewTemplate.isActive && (
                <Button
                  onClick={() => {
                    setActiveTemplate(previewTemplate.id)
                    setPreviewTemplate(null)
                  }}
                >
                  Set as Active
                </Button>
              )}
              <Button
                variant="secondary"
                onClick={() => setPreviewTemplate(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
