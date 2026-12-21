
import { distance } from 'fastest-levenshtein'
import { CardPostData } from './Components/SearchCards'
import { extractDeepText, normalizeText } from './search.extractor'

const getAllowedDistance = (word: string): number => {
  if (word.length <= 3) return 0
  if (word.length <= 5) return 1
  if (word.length <= 8) return 2
  return 3
}

const getFuzzyWordScore = (
  qWord: string,
  targetWords: string[],
  exactWeight: number,
  prefixWeight: number,
  fuzzyWeight: number,
): number => {
  let best = 0
  const maxDist = getAllowedDistance(qWord)

  for (const tWord of targetWords) {
    if (!tWord) continue

    if (tWord === qWord) {
      return exactWeight // Highest possible for this word
    }

    if (tWord.startsWith(qWord) || qWord.startsWith(tWord)) {
      best = Math.max(best, prefixWeight)
      continue
    }

    if (maxDist > 0 && Math.abs(tWord.length - qWord.length) <= maxDist) {
      const dist = distance(qWord, tWord)
      if (dist <= maxDist) {
        // Closer match = higher score
        const ratio = 1 - dist / Math.max(qWord.length, tWord.length)
        best = Math.max(best, Math.round(fuzzyWeight * ratio))
      }
    }
  }

  return best
}

export const calculateSearchScore = (doc: CardPostData, searchQuery: string): number => {
  const safeQuery = normalizeText(searchQuery)
  if (!safeQuery) return 0

  let score = 0

  const title = normalizeText(doc.title ?? '')
  const slug = normalizeText(doc.slug ?? '').replace(/-/g, ' ')
  const metaTitle = normalizeText(doc.meta?.title ?? '')
  const metaDesc = normalizeText(doc.meta?.description ?? '')
  const deepText = normalizeText(
    `${extractDeepText(doc.content)}${extractDeepText(doc.layout)}`,
  )

  // 1. Full phrase matches (strongest signals)
  if (title === safeQuery) score += 250
  else if (title.startsWith(safeQuery)) score += 160
  else if (title.includes(safeQuery)) score += 110

  if (slug === safeQuery) score += 180
  else if (slug.startsWith(safeQuery)) score += 120
  else if (slug.includes(safeQuery)) score += 85

  if (metaTitle.includes(safeQuery)) score += 70
  if (metaDesc.includes(safeQuery)) score += 50
  if (deepText.includes(safeQuery)) score += 80

  // 2. Per-word fuzzy + prefix matches (deduplicated per word)
  const queryWords = Array.from(new Set(safeQuery.split(' ').filter((w) => w.length >= 2)))
  const titleWords = Array.from(new Set(title.split(' ')))
  const slugWords = Array.from(new Set(slug.split(' ')))
  const metaWords = Array.from(new Set(`${metaTitle} ${metaDesc}`.split(' ')))
  const contentWords = Array.from(new Set(deepText.split(' ')))

  let matchedWordsCount = 0

  for (const qWord of queryWords) {
    const titleScore = getFuzzyWordScore(qWord, titleWords, 60, 40, 35)
    const slugScore = getFuzzyWordScore(qWord, slugWords, 45, 30, 25)
    const metaScore = getFuzzyWordScore(qWord, metaWords, 25, 18, 15)
    const contentScore = getFuzzyWordScore(qWord, contentWords, 18, 12, 10)

    const wordBest = Math.max(titleScore, slugScore, metaScore, contentScore)
    if (wordBest > 0) matchedWordsCount += 1

    score += titleScore + slugScore + metaScore + contentScore
  }

  // Bonus if ALL query words matched somewhere
  if (queryWords.length > 1 && matchedWordsCount === queryWords.length) {
    score += 50
  }

  return score
}

export const rankSearchDocs = (docs: CardPostData[], query: string): CardPostData[] =>
  docs
    .map((doc) => ({ doc, score: calculateSearchScore(doc, query) }))
    .filter((item) => item.score >= 15) // cuts out weak noise
    .sort((a, b) => b.score - a.score)
    .map((item) => item.doc)

export const getBannerFontSize = (headingText: string): string => {
  const excess = Math.max(0, headingText.length - 20)
  const vwPart = Math.max(2.2, 6.2 - excess * 0.06).toFixed(2)
  const maxPx = Math.max(32, 64 - Math.floor(excess / 2))
  return `clamp(24px, ${vwPart}vw, ${maxPx}px)`
}

// import { distance } from 'fastest-levenshtein'
// import { CardPostData } from './Components/SearchCards'
// import { extractDeepText, normalizeText } from './search.extractor'

// export const calculateSearchScore = (doc: CardPostData, searchQuery: string): number => {
//   const safeQuery = normalizeText(searchQuery)
//   if (!safeQuery) return 0

//   let score = 0

//   const title = normalizeText(doc.title ?? '')
//   const slug = normalizeText(doc.slug ?? '')
//   const metaTitle = normalizeText(doc.meta?.title ?? '')
//   const metaDesc = normalizeText(doc.meta?.description ?? '')
//   const deepText = normalizeText(
//     `${extractDeepText(doc.content)}${extractDeepText(doc.layout)}`,
//   )

//   if (deepText.includes(safeQuery)) score += 80

//   if (title === safeQuery) score += 200
//   else if (title.startsWith(safeQuery)) score += 140
//   else if (title.includes(safeQuery)) score += 100

//   if (slug === safeQuery) score += 150
//   else if (slug.startsWith(safeQuery)) score += 110
//   else if (slug.includes(safeQuery)) score += 80

//   if (metaTitle.includes(safeQuery)) score += 70
//   if (metaDesc.includes(safeQuery)) score += 50

//   const queryWords = safeQuery.split(' ')
//   const titleWords = title.split(' ')
//   const contentWords = deepText.split(' ')

//   for (const qWord of queryWords) {
//     if (qWord.length < 3) continue
//     const allowedDistance = qWord.length <= 4 ? 1 : qWord.length <= 7 ? 2 : 3

//     for (const tWord of titleWords) {
//       if (distance(qWord, tWord) <= allowedDistance) score += 40
//     }

//     for (const cWord of contentWords) {
//       if (distance(qWord, cWord) <= allowedDistance) score += 15
//     }
//   }

//   for (const qWord of queryWords) {
//     for (const tWord of titleWords) {
//       if (distance(qWord, tWord) <= 1) score += 25
//     }
//   }

//   return score
// }

// export const rankSearchDocs = (docs: CardPostData[], query: string): CardPostData[] =>
//   docs
//     .map((doc) => ({ doc, score: calculateSearchScore(doc, query) }))
//     .filter((item) => item.score > 0)
//     .sort((a, b) => b.score - a.score)
//     .map((item) => item.doc)

// export const getBannerFontSize = (headingText: string): string => {
//   const excess = Math.max(0, headingText.length - 20)
//   const vwPart = Math.max(2.2, 6.2 - excess * 0.06).toFixed(2)
//   const maxPx = Math.max(32, 64 - Math.floor(excess / 2))
//   return `clamp(24px, ${vwPart}vw, ${maxPx}px)`
// }