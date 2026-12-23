import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import { GEMINI_API_KEY, GEMINI_TEXT_MODEL } from '@/utilities/geminiConfig'

const ai = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null

type VoiceLang = 'en-IN' | 'ta-IN' | 'hi-IN' | 'te-IN'

function normalizeLang(lang: unknown): VoiceLang {
  if (lang === 'ta-IN' || lang === 'hi-IN' || lang === 'te-IN' || lang === 'en-IN') {
    return lang
  }
  return 'en-IN'
}

export async function POST(req: Request) {
  try {
    if (!ai) {
      return NextResponse.json({ error: 'Gemini API key not configured' }, { status: 500 })
    }

    const formData = await req.formData()
    const audioFile = formData.get('audio') as File | null

    if (!audioFile || audioFile.size === 0) {
      return NextResponse.json({ error: 'Audio file required' }, { status: 400 })
    }

    const arrayBuffer = await audioFile.arrayBuffer()
    const base64Audio = Buffer.from(arrayBuffer).toString('base64')
    // Strip codec parameters like "audio/webm;codecs=opus" -> "audio/webm"
    const mimeType = (audioFile.type || 'audio/webm').split(';')[0]!.trim()

    const res = await ai.models.generateContent({
      model: GEMINI_TEXT_MODEL,
      contents: [
        {
          role: 'user',
          parts: [
            {
              inlineData: {
                mimeType,
                data: base64Audio,
              },
            },
            {
              text: `Transcribe the spoken audio accurately in its original script/language.
Detect the primary spoken language among:
- English -> "en-IN"
- Tamil -> "ta-IN"
- Hindi -> "hi-IN"
- Telugu -> "te-IN"

If the speech is unclear or silent, return an empty transcript.
Return ONLY valid JSON (no markdown, no code fences) in this exact format:
{"transcript":"...","lang":"en-IN"}`,
            },
          ],
        },
      ],
    })

    const raw = (res.text || '').trim()
    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim()

    let transcript = ''
    let lang: VoiceLang = 'en-IN'

    try {
      const parsed = JSON.parse(cleaned)
      transcript = String(parsed.transcript || '').trim()
      lang = normalizeLang(parsed.lang)
    } catch {
      // Fallback if Gemini returns plain text instead of JSON
      transcript = cleaned
      if (/[\u0B80-\u0BFF]/.test(transcript)) lang = 'ta-IN'
      else if (/[\u0900-\u097F]/.test(transcript)) lang = 'hi-IN'
      else if (/[\u0C00-\u0C7F]/.test(transcript)) lang = 'te-IN'
    }

    return NextResponse.json({
      transcript,
      lang,
    })
  } catch (err) {
    console.error('[STT ERROR]', err)
    return NextResponse.json({ error: 'Failed to transcribe audio' }, { status: 500 })
  }
}