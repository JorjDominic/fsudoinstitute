import type { Metadata } from 'next'
import { CertificatesDashboard } from '@/features/dashboard/certificates-dashboard'

export const metadata: Metadata = {
  title: 'Certificates Dashboard',
}

export default function AdminDashboardPage() {
  return <CertificatesDashboard />
}
