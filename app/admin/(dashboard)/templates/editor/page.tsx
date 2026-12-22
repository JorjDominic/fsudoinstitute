import type { Metadata } from 'next'
import { TemplateEditor } from '@/features/templates/template-editor'

export const metadata: Metadata = {
  title: 'Template Editor',
}

export default function TemplateEditorPage() {
  return <TemplateEditor />
}
