'use client'

import type { SearchFilterGroup } from '../search.types'

type Props = {
  filters: SearchFilterGroup[]
  values: Record<string, string>
  onChange: (label: string, value: string) => void
}

export function SearchFilters({ filters, values, onChange }: Props) {
  if (filters.length === 0) return null

  return (
    <div className="filtersContainer">
      {filters.map((filter) => (
        <div key={filter.label} className="filterGroup">
          <label>{filter.label}</label>
          <select
            value={values[filter.label] ?? ''}
            onChange={(e) => onChange(filter.label, e.target.value)}
          >
            <option value="">All</option>
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  )
}