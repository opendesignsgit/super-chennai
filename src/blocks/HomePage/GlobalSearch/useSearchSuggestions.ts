'use client'

import { useEffect, useMemo, useState } from 'react'
import { SEARCH_CONFIG } from './search.config'
import type { SuggestionItem } from './search.types'

function scoreSuggestion(item: SuggestionItem, query: string): number {
  const q = query.toLowerCase()
  const title = item.title.toLowerCase()
  const desc = (item.description ?? '').toLowerCase()

  if (title === q) return 100
  if (title.startsWith(q)) return 75
  if (title.includes(q)) return 50
  if (desc.includes(q)) return 25
  return 0
}

export function useSearchSuggestions(
  searchTerm: string,
  endpoint: string = SEARCH_CONFIG.suggestionsEndpoint,
) {
  const [items, setItems] = useState<SuggestionItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch(endpoint, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch suggestions')
        return res.json()
      })
      .then((data) => {
        if (Array.isArray(data?.suggestions)) {
          setItems(data.suggestions)
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Error fetching suggestions:', err)
        }
      })

    return () => controller.abort()
  }, [endpoint])

  const filtered = useMemo(() => {
    const q = searchTerm.trim()
    if (!q) return []

    return items
      .map((item) => ({ item, score: scoreSuggestion(item, q) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, SEARCH_CONFIG.maxSuggestions)
      .map((entry) => entry.item)
  }, [items, searchTerm])

  return {
    suggestions: filtered,
    isOpen: isOpen && filtered.length > 0,
    setIsOpen,
    closeSuggestions: () => setIsOpen(false),
  }
}