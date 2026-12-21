export type FilterOption = {
  value: string
  label: string
}

export type SearchFilterGroup = {
  label: string
  options: FilterOption[]
}

export type SuggestionItem = {
  title: string
  description?: string
  slug: string
  collection: string
}

export type GlobalSearchProps = {
  placeholderText: string
  buttonText: string
  onClose?: () => void
  enableFilters?: boolean
  filters?: SearchFilterGroup[]
  searchRoute?: string
  suggestionsEndpoint?: string
}