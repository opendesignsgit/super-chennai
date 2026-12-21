'use client'

import Link from 'next/link'
import { getSuggestionHref } from '../buildSearchUrl'
import type { SuggestionItem } from '../search.types'

type Props = {
  items: SuggestionItem[]
  onSelect: (title: string) => void
}

export function SuggestionsDropdown({ items, onSelect }: Props) {
  if (items.length === 0) return null

  return (
    <ul className="suggestionsList">
      {items.map((item) => (
        <li key={`${item.collection}-${item.slug}`}>
          <Link href={getSuggestionHref(item)} onClick={() => onSelect(item.title)}>
            <div className="block">
              {item.description && (
                <div className="suggestion-description">
                  {item.description}
                  <hr className="border-t border-gray-300 mt-2 mb-2" />
                </div>
              )}
              <strong className="bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-sm font-semibold mr-2">
                {item.title}
              </strong>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}