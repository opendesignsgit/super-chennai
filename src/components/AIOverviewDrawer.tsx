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
  query?: string
  initialOverview?: string
  docs?: DocItem[]
}

function resolveHref(collection?: string, slug?: string) {
  const col = collection ?? ''
  const base =
    col === 'posts' ? 'blog' : col === 'events' ? 'chennai-events' : col === 'pages' ? '' : col
  const cleanSlug = (slug || '').replace(/^\/+/, '')
  return base ? `/${base}/${cleanSlug}` : `/${cleanSlug}`
}

const QUICK_PROMPTS = [
  'Weekend events in Chennai',
  'Best cafes near ECR',
  'Top places to visit',
  'Family hangout spots',
]

export default function AIOverviewChat({
  query = 'Super Chennai',
  initialOverview = 'Vanakkam! Ask me anything about Chennai events, cafes, culture, places, or hidden gems.',
  docs = [],
}: Props) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const chatBoxRef = useRef<HTMLDivElement>(null)

  // Auto-scroll chat thread inside drawer
  useEffect(() => {
    const el = chatBoxRef.current
    if (!el) return
    requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: messages.length <= 1 ? 'auto' : 'smooth',
      })
    })
  }, [messages, loading, open])

  // ESC key to close
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  async function sendMessage(rawText: string) {
    const text = rawText.trim()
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

  function handleSend(e: React.FormEvent) {
    e.preventDefault()
    void sendMessage(input)
  }

  return (
    <>
      {/* 1. Left-Side Vertical Floating Tab (Highest z-index) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Super Chennai AI Assistant"
          className="fixed left-0 top-1/2 z-[9999] flex -translate-y-1/2 items-center gap-2 rounded-r-2xl border border-l-0 border-white/25 bg-gradient-to-b from-[#a34493] to-[#8b3c82] px-2.5 py-4 text-white shadow-[6px_8px_28px_rgba(163,68,147,0.35)] transition-all duration-200 hover:translate-x-0.5 hover:px-3.5"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs">
              ✦
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] [writing-mode:vertical-rl]">
              Ask AI
            </span>
          </div>
        </button>
      )}

      {/* 2. Backdrop Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[9998] bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* 3. Slide-Out Left Drawer (Mobile-Style Panel) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Super Chennai AI Assistant"
        className={`fixed inset-y-0 left-0 z-[9999] flex w-full max-w-[390px] flex-col bg-white shadow-[16px_0_48px_rgba(15,23,42,0.18)] transition-transform duration-300 ease-out sm:inset-y-3 sm:left-3 sm:rounded-3xl sm:border sm:border-[#a34493]/20 ${
          open ? 'translate-x-0' : '-translate-x-full sm:-translate-x-[110%]'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#a34493] to-[#8b3c82] px-5 py-4 text-white sm:rounded-t-3xl">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm backdrop-blur-sm">
              ✦
            </span>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em]">
                Super Chennai AI
              </h2>
              <p className="text-[10px] text-white/80">Your local Chennai guide</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close AI Assistant"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-white transition hover:bg-white/25"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Body */}
        <div
          ref={chatBoxRef}
          className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-5"
        >
          {/* Welcome / Overview Card */}
          <div className="rounded-2xl border border-[#a34493]/15 bg-[#faf7fa] p-4">
            <p className="text-[13.5px] leading-relaxed text-slate-700">{initialOverview}</p>

            {/* Quick Suggestion Pills */}
            {messages.length === 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-full border border-[#a34493]/25 bg-white px-3 py-1 text-[11px] font-medium text-[#8b3c82] transition hover:border-[#a34493] hover:bg-[#a34493]/5"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Initial Docs Cards */}
          {docs.length > 0 && messages.length === 0 && (
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Featured Results
              </p>
              <div className="grid grid-cols-1 gap-2">
                {docs.slice(0, 4).map((doc) => {
                  const href = resolveHref(doc.collection, doc.slug)
                  const imgUrl = doc.meta?.image?.url ?? null

                  return (
                    <a
                      key={`ai-chip-${doc.collection}-${doc.slug}-${doc.id ?? ''}`}
                      href={href}
                      className="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-2.5 transition-all hover:border-[#a34493]/40 hover:shadow-sm"
                    >
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={doc.title ?? ''}
                          className="h-11 w-11 shrink-0 rounded-lg object-cover ring-1 ring-slate-200/60"
                        />
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#a34493] to-[#8b3c82] text-xs font-bold text-white">
                          SC
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-[#a34493]">
                          {doc.title}
                        </p>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-[#8b3c82]">
                          {doc.collection} →
                        </span>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          )}

          {/* Chat Thread */}
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed shadow-sm ${
                  m.role === 'user'
                    ? 'max-w-[85%] rounded-br-sm bg-gradient-to-r from-[#a34493] to-[#8b3c82] text-white'
                    : 'max-w-[92%] rounded-bl-sm border border-[#a34493]/15 bg-[#faf7fa] text-slate-700'
                }`}
              >
                {m.text}
              </div>

              {/* Related Docs inside chat */}
              {m.role === 'assistant' && m.relatedDocs && m.relatedDocs.length > 0 && (
                <div className="mt-2 w-full max-w-[92%] space-y-1.5">
                  {m.relatedDocs.map((doc) => {
                    const href = resolveHref(doc.collection, doc.slug)
                    const imgUrl = doc.meta?.image?.url ?? null

                    return (
                      <a
                        key={`chat-ref-${idx}-${doc.collection}-${doc.slug}`}
                        href={href}
                        className="group flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm transition hover:border-[#a34493]/40"
                      >
                        {imgUrl ? (
                          <img
                            src={imgUrl}
                            alt={doc.title ?? ''}
                            className="h-9 w-9 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#a34493] to-[#8b3c82] text-[10px] font-bold text-white">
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
              <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#a34493]/15 bg-[#faf7fa] px-4 py-2.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a34493]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a34493] [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a34493] [animation-delay:300ms]" />
              </div>
            </div>
          )}
        </div>

        {/* Sticky Bottom Input */}
        <form
          onSubmit={handleSend}
          className="border-t border-slate-100 bg-white p-3 sm:rounded-b-3xl sm:p-4"
        >
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-[#faf7fa] p-1.5 pl-4 transition-all focus-within:border-[#a34493]/60 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#a34493]/15">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Chennai..."
              className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#a34493] to-[#8b3c82] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Ask</span>
              <span>↑</span>
            </button>
          </div>
        </form>
      </aside>
    </>
  )
}
