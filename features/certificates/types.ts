export type TemplateFieldKey =
  | 'internName'
  | 'program'
  | 'hours'
  | 'dates'
  | 'certificateId'
  | 'signatory'
  | 'qrCode'

export type TextAlign = 'left' | 'center' | 'right'

export interface TemplateFieldConfig {
  key: TemplateFieldKey
  label: string
  /** Horizontal anchor in % (0-100) */
  x: number
  /** Vertical anchor in % (0-100) */
  y: number
  /** Font size in container-query inline units (cqi) or QR box size in cqi */
  size: number
  align: TextAlign
  color: string
  visible: boolean
}

export interface CertificateTemplate {
  id: string
  version: string
  name: string
  description: string
  createdAt: string
  isActive: boolean
  /** Uploaded blank certificate data URL, or null for a built-in frame */
  backgroundImage: string | null
  frameStyle: 'production' | 'classic' | 'minimal'
  fields: Record<TemplateFieldKey, TemplateFieldConfig>
}

export type CertificateStatus = 'verified' | 'revoked'

export interface CertificateRecord {
  id: string
  internName: string
  program: string
  hours: number
  startDate: string
  endDate: string
  issuedDate: string
  signatoryName: string
  signatoryTitle: string
  status: CertificateStatus
  revokedAt?: string
  revokedReason?: string
  templateId: string
  templateVersion: string
}
