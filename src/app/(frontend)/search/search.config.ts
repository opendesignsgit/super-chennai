import { CollectionSlug } from 'payload'

export const SEARCH_COLLECTIONS: CollectionSlug[] = [
  'pages',
  'posts',
  'visit',
  'work',
  'events',
  'live',
  'innovate',
  'investments',
  // 'volunteer',
  'neighbourhood',
]

export const SEARCH_LIMIT_PER_COLLECTION = 50
export const MIN_QUERY_LENGTH = 2

export const SEARCH_SELECT = {
  title: true,
  slug: true,
  categories: true,
  meta: true,
  content: true,
  layout: true,
} as const