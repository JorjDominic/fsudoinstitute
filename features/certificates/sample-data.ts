import type {
  CertificateRecord,
  CertificateTemplate,
  TemplateFieldConfig,
  TemplateFieldKey,
} from './types'

export function createDefaultFields(
  overrides?: Partial<Record<TemplateFieldKey, Partial<TemplateFieldConfig>>>
): Record<TemplateFieldKey, TemplateFieldConfig> {
  const base: Record<TemplateFieldKey, TemplateFieldConfig> = {
    internName: {
      key: 'internName',
      label: 'Intern Name',
      x: 50,
      y: 49.5,
      size: 4.9,
      align: 'center',
      color: '#211433',
      visible: true,
    },
    program: {
      key: 'program',
      label: 'Completion Statement',
      x: 50,
      y: 60.5,
      size: 1.55,
      align: 'center',
      color: '#1f1a29',
      visible: true,
    },
    hours: {
      key: 'hours',
      label: 'Training Dates',
      x: 50,
      y: 65,
      size: 1.5,
      align: 'center',
      color: '#1f1a29',
      visible: true,
    },
    dates: {
      key: 'dates',
      label: 'Date of Issuance',
      x: 27,
      y: 83,
      size: 1.35,
      align: 'center',
      color: '#110d1a',
      visible: true,
    },
    signatory: {
      key: 'signatory',
      label: 'Signatory',
      x: 73,
      y: 83,
      size: 1.3,
      align: 'center',
      color: '#110d1a',
      visible: true,
    },
    certificateId: {
      key: 'certificateId',
      label: 'Certificate ID',
      x: 50,
      y: 97.3,
      size: 1.15,
      align: 'center',
      color: '#1f1a29',
      visible: true,
    },
    qrCode: {
      key: 'qrCode',
      label: 'QR Code',
      x: 91,
      y: 84,
      size: 8.2,
      align: 'center',
      color: '#110d1a',
      visible: true,
    },
  }

  if (!overrides) return base

  const merged = { ...base }
  for (const key of Object.keys(overrides) as TemplateFieldKey[]) {
    const patch = overrides[key]
    if (patch) {
      merged[key] = { ...base[key], ...patch }
    }
  }
  return merged
}

export const INITIAL_TEMPLATES: CertificateTemplate[] = [
  {
    id: 'tpl-v1',
    version: 'v1.0',
    name: 'Classic Neutral Frame',
    description:
      'Legacy 2025 neutral double-border layout preserved for earlier OJT cohorts.',
    createdAt: '2025-05-12',
    isActive: false,
    backgroundImage: null,
    frameStyle: 'classic',
    fields: createDefaultFields({
      internName: { y: 44, size: 3.9, color: '#0b0912' },
      program: { y: 54.5, size: 1.9, color: '#2c2540' },
      hours: { y: 61.5, size: 1.5, color: '#4a4459' },
      dates: { x: 50, y: 67, size: 1.4, color: '#4a4459' },
      signatory: { x: 25, y: 82.5, size: 1.4, color: '#0b0912' },
      certificateId: { x: 52, y: 85, size: 1.2, color: '#4a4459' },
      qrCode: { x: 83, y: 80.5, size: 10 },
    }),
  },
  {
    id: 'tpl-v2',
    version: 'v2.0',
    name: 'Standard Certificate Layout',
    description:
      'Current FSudoLab internship certificate layout with verified credential seal.',
    createdAt: '2026-01-18',
    isActive: true,
    backgroundImage: null,
    frameStyle: 'production',
    fields: createDefaultFields(),
  },
]

export const SPECIMEN_SAMPLE: CertificateRecord = {
  id: 'SAMPLE-0000-000000',
  internName: 'Alex Rivera',
  program: 'Full-Stack Web Engineering Intern',
  hours: 480,
  startDate: '2026-06-08',
  endDate: '2026-09-04',
  issuedDate: '2026-09-10',
  signatoryName: 'Authorized Signatory',
  signatoryTitle: 'Program Director',
  status: 'verified',
  templateId: 'tpl-v2',
  templateVersion: 'v2.0',
}

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'DEMO-2026-V2A8K4',
    internName: 'Clara Mendoza',
    program: 'Full-Stack Web Engineering Intern',
    hours: 480,
    startDate: '2026-06-08',
    endDate: '2026-09-04',
    issuedDate: '2026-09-10',
    signatoryName: 'Authorized Signatory',
    signatoryTitle: 'Program Director',
    status: 'verified',
    templateId: 'tpl-v2',
    templateVersion: 'v2.0',
  },
  {
    id: 'DEMO-2026-V2N7Q9',
    internName: 'Mateo Villanueva',
    program: 'Product Design & UI Systems Intern',
    hours: 400,
    startDate: '2026-05-18',
    endDate: '2026-08-07',
    issuedDate: '2026-08-14',
    signatoryName: 'Authorized Signatory',
    signatoryTitle: 'Program Director',
    status: 'verified',
    templateId: 'tpl-v2',
    templateVersion: 'v2.0',
  },
  {
    id: 'DEMO-2026-V2T2H5',
    internName: 'Aisha Lim',
    program: 'Quality Assurance & Test Automation Intern',
    hours: 360,
    startDate: '2026-02-02',
    endDate: '2026-04-17',
    issuedDate: '2026-04-22',
    signatoryName: 'Authorized Signatory',
    signatoryTitle: 'Program Director',
    status: 'verified',
    templateId: 'tpl-v2',
    templateVersion: 'v2.0',
  },
  {
    id: 'DEMO-2025-V1W9C2',
    internName: 'Daniel Soriano',
    program: 'Backend Systems & Cloud Infrastructure Intern',
    hours: 500,
    startDate: '2025-07-07',
    endDate: '2025-10-10',
    issuedDate: '2025-10-15',
    signatoryName: 'Authorized Signatory',
    signatoryTitle: 'Program Director',
    status: 'verified',
    templateId: 'tpl-v1',
    templateVersion: 'v1.0',
  },
  {
    id: 'DEMO-2025-V1B8D4',
    internName: 'Sofia Bautista',
    program: 'Data Analytics & Reporting Intern',
    hours: 300,
    startDate: '2025-06-02',
    endDate: '2025-08-01',
    issuedDate: '2025-08-08',
    signatoryName: 'Authorized Signatory',
    signatoryTitle: 'Program Director',
    status: 'verified',
    templateId: 'tpl-v1',
    templateVersion: 'v1.0',
  },
  {
    id: 'DEMO-2026-REVOKED',
    internName: 'Lucas Fernandez',
    program: 'Frontend Engineering Intern',
    hours: 240,
    startDate: '2026-01-12',
    endDate: '2026-03-06',
    issuedDate: '2026-03-11',
    signatoryName: 'Authorized Signatory',
    signatoryTitle: 'Program Director',
    status: 'revoked',
    revokedAt: '2026-03-28',
    revokedReason:
      'Issued with an incorrect hour count; superseded by a reissued certificate record.',
    templateId: 'tpl-v2',
    templateVersion: 'v2.0',
  },
]

const ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function generateCertificateId(year = new Date().getFullYear()): string {
  const bytes = new Uint8Array(6)
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes)
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256)
    }
  }
  let code = ''
  for (let i = 0; i < bytes.length; i += 1) {
    code += ID_ALPHABET[bytes[i] % ID_ALPHABET.length]
  }
  return `FSI-${year}-${code}`
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—'
  const parsed = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatLongDate(isoDate: string): string {
  if (!isoDate) return '—'
  const parsed = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatNaturalDateRange(startDate: string, endDate: string): string {
  if (!startDate && !endDate) return '—'
  const start = new Date(`${startDate}T00:00:00`)
  const end = new Date(`${endDate}T00:00:00`)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return `${formatLongDate(startDate)} to ${formatLongDate(endDate)}`
  }
  if (start.getFullYear() === end.getFullYear()) {
    const startPart = start.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
    })
    return `${startPart} to ${formatLongDate(endDate)}`
  }
  return `${formatLongDate(startDate)} to ${formatLongDate(endDate)}`
}

export function formatDateRange(startDate: string, endDate: string): string {
  if (!startDate && !endDate) return '—'
  return `${formatDisplayDate(startDate)} – ${formatDisplayDate(endDate)}`
}
