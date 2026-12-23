import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { GEMINI_API_KEY, GEMINI_TEXT_MODEL } from '@/utilities/geminiConfig'
import { searchPostgresHybrid } from '@/app/(frontend)/search/search.ai'

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY })

function pickRelatedDocs(message: string, docs: any[], max = 3) {
  const words = message
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3)

  const scored = (docs || []).map((d: any) => {
    const hay =
      `${d.title ?? ''} ${d.collection ?? ''} ${d.meta?.description ?? d.snippet ?? ''}`.toLowerCase()
    const hits = words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0)
    return { doc: d, hits }
  })

  const matched = scored.filter((s) => s.hits > 0).sort((a, b) => b.hits - a.hits)
  return (matched.length ? matched : scored).slice(0, max).map((s) => s.doc)
}

export async function POST(req: Request) {
  try {
    const { query, message, docs = [], history = [] } = await req.json()

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message required' }, { status: 400 })
    }

    // Fetch fresh docs with image_url from Postgres if home page drawer sends empty docs
    let activeDocs = docs
    if (!activeDocs || activeDocs.length === 0) {
      const payload = await getPayload({ config: configPromise })
      const pool = (payload.db as any).pool
      const freshRows = await searchPostgresHybrid(pool, message, 6).catch(() => [])

      activeDocs = freshRows.map((row: any) => ({
        id: String(row.id ?? ''),
        collection: String(row.collection ?? ''),
        slug: String(row.slug ?? ''),
        title: String(row.title ?? ''),
        snippet: String(row.snippet ?? ''),
        meta: {
          description: String(row.snippet ?? ''),
          ...(row.image_url ? { image: { url: String(row.image_url) } } : {}),
        },
      }))
    }

    const relatedDocs = pickRelatedDocs(message, activeDocs, 3)

    const context = (activeDocs || [])
      .slice(0, 6)
      .map(
        (d: any, i: number) =>
          `${i + 1}. ${d.title} (${d.collection}): ${d.snippet ?? d.meta?.description ?? ''}`,
      )
      .join('\n')

    const chatHistory = history
      .slice(-6)
      .map((m: any) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`)
      .join('\n')

    const res = await ai.models.generateContent({
      model: GEMINI_TEXT_MODEL,
      contents: `You are the Super Chennai AI Assistant inside the website drawer.
Original search: "${query}"

Super Chennai context:
${context || 'No specific DB docs matched.'}

Conversation so far:
${chatHistory}

User follow-up: "${message}"

Reply concisely (2-4 sentences) using the Super Chennai context first. Do not invent facts.`,
    })

    return NextResponse.json({
      reply: res.text?.trim() || 'Sorry, try asking again.',
      relatedDocs,
    })
  } catch (err) {
    console.error('[SEARCH CHAT]', err)
    return NextResponse.json({ error: 'Failed to generate reply' }, { status: 500 })
  }
}
