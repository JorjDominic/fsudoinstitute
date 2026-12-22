import { Search } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Field, fieldAttributes, type FieldProps } from './field'

export function Input({
  id,
  label,
  hideLabel,
  hint,
  error,
  className = '',
  ...props
}: FieldProps & ComponentProps<'input'>) {
  const field = { id, label, hideLabel, hint, error }
  const search = props.type === 'search'
  return (
    <Field {...field}>
      <div className="relative">
        {search && (
          <Search
            size={18}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
        )}
        <input
          {...props}
          {...fieldAttributes(field)}
          className={`control ${search ? 'pl-11' : ''} ${className}`}
        />
      </div>
    </Field>
  )
}
