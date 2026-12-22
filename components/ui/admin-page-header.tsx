import type { ReactNode } from 'react'

export function AdminPageHeader({
  title,
  accent,
  description,
  action,
}: {
  title: string
  accent?: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
      <div className="min-w-0">
        <h1 className="text-3xl tracking-[-0.04em] sm:text-[2.25rem]">
          {title}
          {accent && (
            <>
              {' '}
              <span className="text-brand">{accent}</span>
            </>
          )}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-plum">
          {description}
        </p>
      </div>
      {action && <div className="admin-page-action">{action}</div>}
    </div>
  )
}
