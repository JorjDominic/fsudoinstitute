import type { Metadata } from 'next'
import { CertificateForm } from '@/features/certificates/certificate-form'

export const metadata: Metadata = {
  title: 'Edit Certificate',
}

export default async function EditCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CertificateForm mode="edit" certificateId={id} />
}
