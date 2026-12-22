import type { ReactNode } from 'react'
import { Card } from './card'

export function Table({
  label,
  columns,
  children,
  embedded = false,
}: {
  label: string
  columns: string[]
  children: ReactNode
  embedded?: boolean
}) {
  const table = (
    <div
      className="min-w-0 overflow-x-auto"
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      <table
        role="table"
        aria-label={label}
        className="admin-data-table w-full text-left text-sm"
      >
        <thead role="rowgroup" className="bg-canvas text-muted">
          <tr role="row">
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody
          role="rowgroup"
          className="[&_tr]:border-t [&_tr]:border-line [&_tr:hover]:bg-canvas"
        >
          {children}
        </tbody>
      </table>
    </div>
  )
  return embedded ? table : <Card>{table}</Card>
}
