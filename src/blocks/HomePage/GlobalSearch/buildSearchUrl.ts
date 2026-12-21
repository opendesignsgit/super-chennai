type BuildSearchUrlInput = {
  baseRoute: string
  query: string
  filters?: Record<string, string>
  enableFilters?: boolean
}

export function buildSearchUrl({
  baseRoute,
  query,
  filters = {},
  enableFilters = false,
}: BuildSearchUrlInput): string {
  const params = new URLSearchParams()
  const trimmed = query.trim()

  if (trimmed) {
    params.set('q', trimmed)
  }

  if (enableFilters) {
    for (const [key, value] of Object.entries(filters)) {
      if (value) params.set(key, value)
    }
  }

  const queryString = params.toString()
  return queryString ? `${baseRoute}?${queryString}` : baseRoute
}

export function getSuggestionHref(item: Pick<SuggestionItem, 'slug' | 'collection'>): string {
  return item.slug === 'home' ? '/' : `/${item.collection}/${item.slug}`
}

import type { SuggestionItem } from './search.types'