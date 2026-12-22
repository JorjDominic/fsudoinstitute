import type { Metadata } from 'next'
import { CertificateForm } from '@/features/certificates/certificate-form'
import { generateCertificateId } from '@/features/certificates/sample-data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Issue Certificate',
}

export default function NewCertificatePage() {
  return <CertificateForm mode="create" initialId={generateCertificateId()} />
}
