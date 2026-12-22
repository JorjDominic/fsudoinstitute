import type { ComponentProps } from 'react'
import { Field, fieldAttributes, type FieldProps } from './field'

export function Select({
  id,
  label,
  hideLabel,
  hint,
  error,
  className = '',
  children,
  ...props
}: FieldProps & ComponentProps<'select'>) {
  const field = { id, label, hideLabel, hint, error }
  return (
    <Field {...field}>
      <select {...props} {...fieldAttributes(field)} className={`control ${className}`}>
        {children}
      </select>
    </Field>
  )
}
