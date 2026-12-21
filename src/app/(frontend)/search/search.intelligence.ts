const STOP_WORDS = new Set([
  'in', 'at', 'of', 'the', 'a', 'an', 'for', 'to', 'and', 'or', 'on', 'with',
  'best', 'top', 'good', 'great', 'near', 'me', 'is', 'are', 'what', 'where',
  'how', 'from', 'by', 'chennai', 'super', 'guide',
])

const SYNONYM_MAP: Record<string, string[]> = {
  food: ['restaurant', 'restaurants', 'dining', 'cafe', 'cafes', 'eat', 'biryani', 'cuisine', 'mess', 'kitchen', 'tiffin', 'hotel', 'buffet'],
  restaurant: ['food', 'dining', 'cafe', 'biryani', 'cuisine', 'mess', 'kitchen', 'eat'],
  cafe: ['coffee', 'bistro', 'bakery', 'dessert', 'tea', 'roasters'],
  coffee: ['cafe', 'bistro', 'roasters', 'filter coffee'],
  beach: ['beachside', 'coast', 'ocean', 'sea', 'ecr', 'covelong', 'besant nagar'],
  rooftop: ['skydeck', 'open-air', 'bar', 'lounge', 'view'],
  party: ['bar', 'lounge', 'cocktail', 'nightlife', 'pub', 'music'],
  veg: ['vegetarian', 'pure-veg', 'jain', 'millet', 'sangeetha'],
  job: ['work', 'career', 'hiring', 'startup', 'it', 'office'],
  stay: ['live', 'apartment', 'neighbourhood', 'rent', 'flat'],
  help: ['volunteer', 'ngo', 'community', 'donate'],
  invest: ['investments', 'business', 'startup', 'funding', 'economy'],
}

// Simple singularizer: "foods" -> "food", "restaurants" -> "restaurant", "cafes" -> "cafe"
const stemWord = (word: string): string => {
  if (word.length > 4 && word.endsWith('es') && !word.endsWith('ses')) return word.slice(0, -1)
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1)
  return word
}

export type AnalyzedQuery = {
  original: string
  normalized: string
  coreTokens: string[]
  expandedTokens: string[]
}

export const analyzeQuery = (rawQuery: string): AnalyzedQuery => {
  const normalized = rawQuery
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')

  const allTokens = normalized.split(' ').filter(Boolean)
  const filtered = allTokens
    .filter((t) => !STOP_WORDS.has(t) && t.length >= 2)
    .map(stemWord)

  const coreTokens = filtered.length > 0 ? Array.from(new Set(filtered)) : allTokens.map(stemWord)

  const expandedSet = new Set<string>(coreTokens)
  for (const token of coreTokens) {
    if (SYNONYM_MAP[token]) {
      SYNONYM_MAP[token].forEach((syn) => expandedSet.add(syn))
    }
    for (const [key, values] of Object.entries(SYNONYM_MAP)) {
      if (values.includes(token)) {
        expandedSet.add(key)
      }
    }
  }

  return {
    original: rawQuery,
    normalized,
    coreTokens,
    expandedTokens: Array.from(expandedSet),
  }
}