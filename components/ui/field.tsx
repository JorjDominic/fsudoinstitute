import type { ReactNode } from 'react'

export type FieldProps = {
  id: string
  label: string
  hideLabel?: boolean
  error?: string
  hint?: string
}

export function fieldAttributes({ id, error, hint }: FieldProps) {
  return {
    id,
    'aria-invalid': !!error,
    'aria-describedby': error || hint ? `${id}-message` : undefined,
  }
}

export function Field({
  id,
  label,
  hideLabel,
  error,
  hint,
  children,
}: FieldProps & { children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label
        className={hideLabel ? 'sr-only' : 'mb-2 block text-sm font-semibold text-ink'}
        htmlFor={id}
      >
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p
          id={`${id}-message`}
          role={error ? 'alert' : undefined}
          className={`mt-1.5 text-sm ${error ? 'text-error' : 'text-muted'}`}
        >
          {error || hint}
        </p>
      )}
    </div>
  )
}
