import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import { GEMINI_API_KEY } from '@/utilities/geminiConfig'

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY })

export async function POST(req: Request) {
  try {
    const { query, message, docs, history = [] } = await req.json()

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message required' }, { status: 400 })
    }

    const context = (docs || [])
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
      model: 'gemini-3.5-flash-lite',
      contents: `You are the Super Chennai AI Assistant inside the search page.
Original search: "${query}"

Super Chennai context:
${context || 'No specific DB docs matched.'}

Conversation so far:
${chatHistory}

User follow-up: "${message}"

Reply concisely (2-4 sentences) using the Super Chennai context first. Do not invent facts.`,
    })

    return NextResponse.json({ reply: res.text?.trim() || 'Sorry, try asking again.' })
  } catch (err) {
    console.error('[SEARCH CHAT]', err)
    return NextResponse.json({ error: 'Failed to generate reply' }, { status: 500 })
  }
}