

import { GoogleGenAI } from '@google/genai'
import { extractDeepText } from '@/app/(frontend)/search/search.extractor'

import { GEMINI_API_KEY } from '@/utilities/geminiConfig'

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY })

const COLLECTION_ROUTE_MAP: Record<string, string> = {
  posts: 'blog',
  events: 'chennai-events',
  pages: '',
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function parseRetryDelayMs(err: any): number | null {
  const raw = JSON.stringify(err ?? '')
  const match = raw.match(/retryDelay["']?\s*:\s*["']?(\d+)(?:\.\d+)?s/i)
  if (match) return (Number(match[1]) + 2) * 1000
  return null
}

function normalizeMediaUrl(media: any): string | null {
  if (!media) return null
  if (typeof media === 'string') {
    return media.startsWith('http') || media.startsWith('/') ? media : null
  }
  const url = media?.url ?? media?.sizes?.card?.url ?? media?.sizes?.thumbnail?.url ?? null
  return typeof url === 'string' && url.length > 0 ? url : null
}

export function extractImageUrl(doc: any): string | null {
  return (
    normalizeMediaUrl(doc?.heroImage) ??
    normalizeMediaUrl(doc?.meta?.image) ??
    normalizeMediaUrl(doc?.image) ??
    null
  )
}

export async function generateEmbedding(text: string, maxRetries = 5): Promise<number[]> {
  const trimmed = text.slice(0, 2500)
  let attempt = 0

  while (true) {
    try {
      const res = await ai.models.embedContent({
        model: 'gemini-embedding-001',
        contents: trimmed,
        config: {
          outputDimensionality: 768,
        },
      })
      return res.embeddings?.[0]?.values ?? []
    } catch (err: any) {
      const status = err?.status ?? err?.code
      const isRateLimit =
        status === 429 || String(err?.message ?? '').includes('RESOURCE_EXHAUSTED')

      if (!isRateLimit || attempt >= maxRetries) {
        throw err
      }

      const waitMs = parseRetryDelayMs(err) ?? Math.min(60_000, 5_000 * 2 ** attempt)
      console.warn(
        `[EMBEDDING] 429 quota hit, waiting ${Math.round(waitMs / 1000)}s (retry ${attempt + 1}/${maxRetries})`,
      )
      await sleep(waitMs)
      attempt++
    }
  }
}

export function buildDocRoute(collection: string, slug: string): string {
  const cleanSlug = slug.replace(/^\/+/, '')
  const base = collection in COLLECTION_ROUTE_MAP ? COLLECTION_ROUTE_MAP[collection] : collection
  return base ? `/${base}/${cleanSlug}` : `/${cleanSlug}`
}

export async function indexDocumentToPostgres(pool: any, collection: string, doc: any) {
  if (!doc?.id) return

  // Skip drafts if Payload draft status is present
  if (doc._status && doc._status !== 'published') return

  const title = String(doc.title ?? '')
  const slug = String(doc.slug ?? '')
  const rawText = `${title}\n${doc.meta?.description ?? ''}\n${extractDeepText(doc.content)} ${extractDeepText(doc.layout)}`
  const searchableText = rawText.replace(/\s+/g, ' ').trim().slice(0, 6000)

  if (!searchableText) return

  const embedding = await generateEmbedding(searchableText)
  const embeddingJson = embedding.length > 0 ? JSON.stringify(embedding) : null
  const routeUrl = buildDocRoute(collection, slug)
  const imageUrl = extractImageUrl(doc)

  await pool.query(
    `
    INSERT INTO search_index (
      source_collection,
      doc_id,
      slug,
      title,
      route_url,
      snippet,
      image_url,
      searchable_text,
      embedding,
      updated_at
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, NOW())
    ON CONFLICT (source_collection, doc_id)
    DO UPDATE SET
      slug = EXCLUDED.slug,
      title = EXCLUDED.title,
      route_url = EXCLUDED.route_url,
      snippet = EXCLUDED.snippet,
      image_url = COALESCE(EXCLUDED.image_url, search_index.image_url),
      searchable_text = EXCLUDED.searchable_text,
      embedding = COALESCE(EXCLUDED.embedding, search_index.embedding),
      updated_at = NOW();
    `,
    [
      collection,
      String(doc.id),
      slug,
      title,
      routeUrl,
      (doc.meta?.description ?? searchableText).slice(0, 180),
      imageUrl,
      searchableText,
      embeddingJson,
    ],
  )
}
