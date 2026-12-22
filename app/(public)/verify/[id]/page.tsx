import type { Metadata } from 'next'
import { VerificationResult } from '@/features/verification/verification-result'

export const metadata: Metadata = {
  title: 'Verify Certificate',
}

export default async function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <VerificationResult rawId={id} />
}
