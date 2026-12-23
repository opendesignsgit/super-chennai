import { GoogleGenAI } from '@google/genai'
import { generateEmbedding } from '@/utilities/aiSearchIndexer'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY ?? ''
const GEMINI_TEXT_MODEL = process.env.GEMINI_TEXT_MODEL ?? 'gemini-3.5-flash-lite'
const GOOGLE_SEARCH_API_KEY = process.env.GOOGLE_SEARCH_API_KEY ?? ''
const GOOGLE_SEARCH_CX = process.env.GOOGLE_SEARCH_CX ?? ''
const ai = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null

export type WebRelatedItem = {
  title: string
  link: string
  snippet: string
}

function cosineSimilarity(a: number[] | null | undefined, b: number[]): number {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length === 0 || a.length !== b.length) {
    return 0
  }
  let dot = 0
  let normA = 0
  let normB = 0
  for (let i = 0; i < a.length; i++) {
    const aiVal = a[i]
    const biVal = b[i]
    if (aiVal === undefined || biVal === undefined) continue
    dot += aiVal * biVal
    normA += aiVal * aiVal
    normB += biVal * biVal
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB)
  return denom === 0 ? 0 : dot / denom
}

export async function searchPostgresHybrid(pool: any, query: string, limit = 16) {
  const queryEmbedding = await generateEmbedding(query).catch((err) => {
    console.error('[SEARCH] Query embedding failed:', err)
    return []
  })

  const { rows } = await pool.query(
    `
    SELECT
      source_collection AS collection,
      doc_id AS id,
      slug,
      title,
      route_url,
      snippet,
      image_url,
      embedding,
      ts_rank(to_tsvector('english', searchable_text), plainto_tsquery('english', $1)) AS keyword_score
    FROM search_index
    WHERE slug NOT IN ('home', 'about-us', 'faqs', 'live', 'dep-page')
    ORDER BY keyword_score DESC, updated_at DESC
    LIMIT 200;
    `,
    [query],
  )

  const scored = rows.map((r: any) => {
    let emb: number[] | null = null
    if (typeof r.embedding === 'string') {
      try {
        emb = JSON.parse(r.embedding)
      } catch {
        emb = null
      }
    } else if (Array.isArray(r.embedding)) {
      emb = r.embedding
    }

    const semanticScore = cosineSimilarity(emb, queryEmbedding)
    const keywordScore = Number(r.keyword_score ?? 0)
    const hybridScore = semanticScore * 0.7 + Math.min(keywordScore, 1) * 0.3

    return {
      ...r,
      semantic_score: semanticScore,
      hybrid_score: hybridScore,
    }
  })

  return scored
    .filter((r: any) => r.semantic_score >= 0.35 || Number(r.keyword_score) > 0)
    .sort((a: any, b: any) => b.hybrid_score - a.hybrid_score)
    .slice(0, limit)
}

const overviewCache = new Map<string, { expires: number; text: string | null }>()
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function generateAIOverview(query: string, topDocs: any[]): Promise<string | null> {
  function getAiClient(): GoogleGenAI | null {
    if (!GEMINI_API_KEY) return null
    return ai
  }

  if (!topDocs.length || !GEMINI_API_KEY) return null

  const cacheKey = `${query.toLowerCase().trim()}::${topDocs
    .slice(0, 5)
    .map((d) => `${d.collection}:${d.id}`)
    .join(',')}`
  const cached = overviewCache.get(cacheKey)
  if (cached && cached.expires > Date.now()) return cached.text

  const context = topDocs
    .slice(0, 5)
    .map(
      (d, i) => `${i + 1}. ${d.title} (${d.collection}): ${d.snippet ?? d.meta?.description ?? ''}`,
    )
    .join('\n')

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const client = getAiClient()
      if (!topDocs.length || !client) return null

      const res = await client.models.generateContent({
        model: GEMINI_TEXT_MODEL,
        contents: `You are the Super Chennai AI Search Assistant.
        User searched: "${query}"
       Using ONLY the Super Chennai results below, write a helpful, concise 2-3 sentence answer highlighting the best matches. Do not invent facts.
        Results:
        ${context}`,
      })

      const text = res.text?.trim() || null
      overviewCache.set(cacheKey, { expires: Date.now() + 10 * 60_000, text })
      return text
    } catch (err: any) {
      const status = err?.status ?? err?.code
      const retryable = status === 503 || status === 429
      if (!retryable || attempt === 2) {
        console.error('[SEARCH] AI Overview failed:', err)
        return null
      }
      await sleep(800 * (attempt + 1))
    }
  }

  return null
}

const groundingCache = new Map<string, { expires: number; items: WebRelatedItem[] }>()
let groundingCooldownUntil = 0

export async function fetchGoogleRelatedResults(query: string): Promise<WebRelatedItem[]> {
  function getAiClient(): GoogleGenAI | null {
    if (!GEMINI_API_KEY) return null
    return ai
  }

  if (!GEMINI_API_KEY) return []
  if (Date.now() < groundingCooldownUntil) return []

  const key = query.toLowerCase().trim()
  const cached = groundingCache.get(key)
  if (cached && cached.expires > Date.now()) return cached.items

  try {
    const client = getAiClient()
    if (!client) return []
    if (Date.now() < groundingCooldownUntil) return []

   
    const res = await client.models.generateContent({
      model: GEMINI_TEXT_MODEL,
      contents: `List 5 concise, factual web recommendations related to "${query}" in Chennai.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    })

    const chunks = res.candidates?.[0]?.groundingMetadata?.groundingChunks ?? []
    const links: WebRelatedItem[] = []
    const seen = new Set<string>()

    for (const chunk of chunks) {
      const uri = chunk?.web?.uri
      const title = chunk?.web?.title
      if (!uri || seen.has(uri)) continue
      seen.add(uri)

      links.push({
        title: title || 'Chennai Web Source',
        link: uri,
        snippet: res.text?.slice(0, 160) || `Web result for ${query} in Chennai`,
      })
    }

    const result = links.slice(0, 6)
    groundingCache.set(key, { expires: Date.now() + 3600_000, items: result })
    return result
  } catch (err: any) {
    const status = err?.status ?? err?.code
    if (status === 429 || String(err?.message ?? '').includes('RESOURCE_EXHAUSTED')) {
      groundingCooldownUntil = Date.now() + 5 * 60_000 
    }
    console.warn('[SEARCH] Gemini grounding fallback failed:', err)
    return []
  }
}
