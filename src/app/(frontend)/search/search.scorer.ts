

import { distance } from 'fastest-levenshtein'
import { CardPostData } from './Components/SearchCards'
import { extractDeepText, normalizeText } from './search.extractor'
import { analyzeQuery } from './search.intelligence'

export type RankedSearchDoc = CardPostData & {
  _score: number
}

// Junk/system slugs that should never appear in normal content search
const EXCLUDED_SLUGS = new Set(['home', 'about-us', 'faqs', 'live', 'dep-page'])

// Whole-word match regex (prevents "food" matching inside "seafood-unrelated" or "eat" matching "feature")
const hasWholeWord = (text: string, word: string): boolean => {
  if (!text || !word) return false
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${escaped}\\b`, 'i').test(text)
}

export const calculateSearchScore = (
  doc: CardPostData,
  analyzed: ReturnType<typeof analyzeQuery>,
): number => {
  if (!analyzed.normalized) return 0

  const slugRaw = (doc.slug ?? '').toLowerCase().trim()
  if (EXCLUDED_SLUGS.has(slugRaw)) return 0

  const title = normalizeText(doc.title ?? '')
  const slug = normalizeText(slugRaw)
  const metaTitle = normalizeText(doc.meta?.title ?? '')
  const metaDesc = normalizeText(doc.meta?.description ?? '')
  const deepText = normalizeText(`${extractDeepText(doc.content)} ${extractDeepText(doc.layout)}`)

  let score = 0
  let matchedAnyCoreOrSynonym = false

  // 1. Exact full query match in title
  if (title === analyzed.normalized) score += 300
  else if (title.includes(analyzed.normalized)) score += 150

  // 2. Core token & synonym whole-word matching
  for (const token of analyzed.expandedTokens) {
    const isCore = analyzed.coreTokens.includes(token)
    const weight = isCore ? 1 : 0.6

    if (hasWholeWord(title, token)) {
      score += 80 * weight
      matchedAnyCoreOrSynonym = true
    } else if (hasWholeWord(slug, token)) {
      score += 55 * weight
      matchedAnyCoreOrSynonym = true
    } else if (hasWholeWord(metaTitle, token) || hasWholeWord(metaDesc, token)) {
      score += 45 * weight
      matchedAnyCoreOrSynonym = true
    } else if (hasWholeWord(deepText, token)) {
      // Only reward deepText for core words or strong synonyms, with lower weight
      score += isCore ? 15 : 8
      if (isCore) matchedAnyCoreOrSynonym = true
    }
  }

  // This stops "food" matching "good"/"mood"/"for"!
  if (!matchedAnyCoreOrSynonym) {
    const titleWords = title.split(' ').filter((w) => w.length >= 4)
    for (const token of analyzed.coreTokens) {
      if (token.length < 5) continue
      const allowedDist = token.length <= 6 ? 1 : 2
      if (titleWords.some((tw) => distance(token, tw) <= allowedDist)) {
        score += 35
        matchedAnyCoreOrSynonym = true
      }
    }
  }

  return Math.round(score)
}

export const rankSearchDocs = (docs: CardPostData[], query: string): RankedSearchDoc[] => {
  const analyzed = analyzeQuery(query)
  const MIN_SCORE = 45

  return docs
    .map((doc) => ({ ...doc, _score: calculateSearchScore(doc, analyzed) }))
    .filter((item) => item._score >= MIN_SCORE)
    .sort((a, b) => b._score - a._score)
}

export const getBannerFontSize = (headingText: string): string => {
  const excess = Math.max(0, headingText.length - 20)
  const vwPart = Math.max(2.2, 6.2 - excess * 0.06).toFixed(2)
  const maxPx = Math.max(32, 64 - Math.floor(excess / 2))
  return `clamp(24px, ${vwPart}vw, ${maxPx}px)`
}
