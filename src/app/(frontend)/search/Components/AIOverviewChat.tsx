/* eslint-disable @next/next/no-img-element */
'use client'

import { useState, useRef, useEffect } from 'react'

type DocItem = {
  id?: string
  collection?: string
  slug?: string
  title?: string
  meta?: { description?: string; image?: { url?: string } }
}

type Message = {
  role: 'user' | 'assistant'
  text: string
  relatedDocs?: DocItem[]
}

type Props = {
  query: string
  initialOverview: string
  docs: DocItem[]
}

function resolveHref(collection?: string, slug?: string) {
  const col = collection ?? ''
  const base =
    col === 'posts' ? 'blog' : col === 'events' ? 'chennai-events' : col === 'pages' ? '' : col
  const cleanSlug = (slug || '').replace(/^\/+/, '')
  return base ? `/${base}/${cleanSlug}` : `/${cleanSlug}`
}

export default function AIOverviewChat({ query, initialOverview, docs }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const chatBoxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = chatBoxRef.current
    if (!el) return

    requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: messages.length <= 1 ? 'auto' : 'smooth',
      })
    })
  }, [messages, loading])

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const nextHistory: Message[] = [...messages, { role: 'user', text }]
    setMessages(nextHistory)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/search-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          message: text,
          docs: docs.slice(0, 6),
          history: messages,
        }),
      })
      const data = await res.json()

      setMessages([
        ...nextHistory,
        {
          role: 'assistant',
          text: data.reply || 'No response generated.',
          relatedDocs: Array.isArray(data.relatedDocs) ? data.relatedDocs : [],
        },
      ])
    } catch {
      setMessages([
        ...nextHistory,
        { role: 'assistant', text: 'Something went wrong. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-[#a34493]/20 bg-white shadow-[0_12px_40px_rgba(163,68,147,0.08)]">
      {/* Premium Brand Top Strip */}
      <div className="flex items-center justify-between bg-gradient-to-r from-[#a34493] to-[#8b3c82] px-5 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs backdrop-blur-sm">
            ✦
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em]">
            Super Chennai AI Overview
          </span>
        </div>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white/95">
          AI Powered
        </span>
      </div>

      {/* Main Content Area */}
      <div className="p-5 sm:p-6">
        {/* Initial AI Summary */}
        <p className="text-[15px] leading-relaxed text-slate-700">{initialOverview}</p>

        {/* Top 4 Clickable Image Cards */}
        {docs.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {docs.slice(0, 4).map((doc) => {
              const href = resolveHref(doc.collection, doc.slug)
              const imgUrl = doc.meta?.image?.url ?? null

              return (
                <a
                  key={`ai-chip-${doc.collection}-${doc.slug}-${doc.id ?? ''}`}
                  href={href}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#faf7fa] p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#a34493]/40 hover:bg-white hover:shadow-[0_6px_18px_rgba(163,68,147,0.12)]"
                >
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt={doc.title ?? ''}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover ring-1 ring-slate-200/60"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#a34493] to-[#8b3c82] text-xs font-bold text-white">
                      SC
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-800 transition-colors group-hover:text-[#a34493]">
                      {doc.title}
                    </p>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-[#8b3c82]">
                      {doc.collection}
                      <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        )}

        {/* Follow-up Chat Thread */}
        {messages.length > 0 && (
          <div
            ref={chatBoxRef}
            className="mt-5 max-h-80 space-y-3 overflow-y-auto overscroll-contain border-t border-slate-100 pt-4 pr-1"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                    m.role === 'user'
                      ? 'max-w-[85%] rounded-br-sm bg-gradient-to-r from-[#a34493] to-[#8b3c82] text-white'
                      : 'max-w-[90%] rounded-bl-sm border border-[#a34493]/15 bg-[#faf7fa] text-slate-700'
                  }`}
                >
                  {m.text}
                </div>

                {/* Related Image + Link Cards inside chat */}
                {m.role === 'assistant' && m.relatedDocs && m.relatedDocs.length > 0 && (
                  <div className="mt-2 grid w-full max-w-[92%] grid-cols-1 gap-2 sm:grid-cols-3">
                    {m.relatedDocs.map((doc) => {
                      const href = resolveHref(doc.collection, doc.slug)
                      const imgUrl = doc.meta?.image?.url ?? null

                      return (
                        <a
                          key={`chat-ref-${idx}-${doc.collection}-${doc.slug}`}
                          href={href}
                          className="group flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm transition-all hover:border-[#a34493]/40 hover:shadow-[0_4px_12px_rgba(163,68,147,0.12)]"
                        >
                          {imgUrl ? (
                            <img
                              src={imgUrl}
                              alt={doc.title ?? ''}
                              className="h-10 w-10 shrink-0 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#a34493] to-[#8b3c82] text-[10px] font-bold text-white">
                              SC
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[11px] font-semibold text-slate-800 group-hover:text-[#a34493]">
                              {doc.title}
                            </p>
                            <span className="text-[9px] font-medium uppercase tracking-wider text-[#8b3c82]">
                              {doc.collection} →
                            </span>
                          </div>
                        </a>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#a34493]/15 bg-[#faf7fa] px-4 py-2.5 text-xs font-medium text-[#8b3c82]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a34493]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a34493] [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a34493] [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Premium Pill Follow-up Input */}
        <form
          onSubmit={handleSend}
          className="mt-5 flex items-center gap-2 rounded-full border border-slate-200 bg-[#faf7fa] p-1.5 pl-4 transition-all focus-within:border-[#a34493]/60 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#a34493]/15"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything more about this..."
            className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#a34493] to-[#8b3c82] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Ask</span>
            <span>↑</span>
          </button>
        </form>
      </div>
    </section>
  )
}
