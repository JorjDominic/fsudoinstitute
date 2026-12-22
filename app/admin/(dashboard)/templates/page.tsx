import type { Metadata } from 'next'
import { TemplatesList } from '@/features/templates/templates-list'

export const metadata: Metadata = {
  title: 'Certificate Templates',
}

export default function TemplatesPage() {
  return <TemplatesList />
}
