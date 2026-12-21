'use client'

import React, { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: {
          new (
            options: {
              pageLanguage: string
              includedLanguages?: string
              layout?: number
              autoDisplay?: boolean
            },
            elementId: string,
          ): void
          InlineLayout?: {
            SIMPLE?: number
            HORIZONTAL?: number
            VERTICAL?: number
          }
        }
      }
    }
    googleTranslateElementInit?: () => void
  }
}

export const isLocal =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')

export const API_BASE_URL = isLocal ? 'http://localhost:3000' : 'https://demo.superchennai.com'

export const PRIMARY_COLOR = '#a34493'
export const SECONDARY_COLOR = '#8b3c82'
export const HOVER_BG_COLOR = '#f9ebf7'

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'EN' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
] as const

type LangCode = (typeof LANGUAGES)[number]['code']

const INCLUDED_LANGUAGES = LANGUAGES.map((l) => l.code).join(',')

function setGoogTransCookie(langCode: LangCode) {
  const sourceLang = 'en'
  const cookieValue = langCode === sourceLang ? '' : `/${sourceLang}/${langCode}`

  if (!cookieValue) {
    document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    document.cookie = `googtrans=; path=/; domain=${window.location.hostname}; expires=Thu, 01 Jan 1970 00:00:00 GMT`
  } else {
    document.cookie = `googtrans=${cookieValue}; path=/`
    document.cookie = `googtrans=${cookieValue}; path=/; domain=${window.location.hostname}`
  }
}

function getCurrentLangFromCookie(): LangCode {
  if (typeof document === 'undefined') return 'en'
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/)
  if (!match?.[1]) return 'en'
  const parts = match[1].split('/')
  const code = (parts[2] || 'en') as LangCode
  return LANGUAGES.some((l) => l.code === code) ? code : 'en'
}

function syncLangLayoutAttributes(langCode: LangCode) {
  const htmlEl = document.documentElement
  const isIndic = ['ta', 'hi', 'te', 'ml', 'kn'].includes(langCode)

  htmlEl.setAttribute('data-translated-lang', langCode)
  if (isIndic) {
    htmlEl.setAttribute('data-script-mode', 'indic')
  } else {
    htmlEl.removeAttribute('data-script-mode')
  }
}

function cleanGoogleArtifacts() {
  if (document.body.style.top && document.body.style.top !== '0px') {
    document.body.style.top = '0px'
  }
  if (document.body.style.marginTop && document.body.style.marginTop !== '0px') {
    document.body.style.marginTop = '0px'
  }

  const selectors = [
    'body > .skiptranslate',
    '.VIpgJd-ZVi9od-ORHb',
    '.VIpgJd-ZVi9od-ORHb-OEVmcd',
    '#goog-gt-tt',
    '.VIpgJd-yAWNEb-L7lbkb',
    '.VIpgJd-yAWNEb-hvhgNd',
    '.goog-te-spinner-pos',
    '.goog-te-balloon-frame',
    '.goog-te-banner-frame',
    '.goog-tooltip',
    '.goog-tooltip-skiptranslate',
    '.VIpgJd-ZVi9od-aZ2wEe-OiiCO',
    '.VIpgJd-ZVi9od-aZ2wEe-OiiCO-ti6hGc',
    '[class*="VIpgJd-ZVi9od-aZ2wEe"]',
  ]

  for (const sel of selectors) {
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      // if (el.id === 'goog-gt-tt') {
      //   el.remove()
      //   return
      // }
      if (el.id === 'goog-gt-tt' || el.matches('body > .skiptranslate')) {
        el.style.setProperty('display', 'none', 'important')
        el.style.setProperty('height', '0', 'important')
        el.style.setProperty('overflow', 'hidden', 'important')
      }
      el.style.setProperty('display', 'none', 'important')
      el.style.setProperty('visibility', 'hidden', 'important')
      el.style.setProperty('opacity', '0', 'important')
      el.style.setProperty('pointer-events', 'none', 'important')
    })
  }
}

export const PageTranslator: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<LangCode>('en')
  const [open, setOpen] = useState(false)
  const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  })
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const initialLang = getCurrentLangFromCookie()
    setCurrentLang(initialLang)
    syncLangLayoutAttributes(initialLang)
    cleanGoogleArtifacts()

    const initWidget = () => {
      if (window.google?.translate?.TranslateElement) {
        const container = document.getElementById('google_translate_element')
        if (container) container.innerHTML = ''

        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: INCLUDED_LANGUAGES,
            autoDisplay: false,
          },
          'google_translate_element',
        )
      }
      cleanGoogleArtifacts()
    }

    window.googleTranslateElementInit = initWidget

    const scriptSrc = `${API_BASE_URL ? '' : ''}https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit`
    const existingScript = document.getElementById('google-translate-script')
    if (!existingScript) {
      const script = document.createElement('script')
      script.id = 'google-translate-script'
      script.src = scriptSrc
      script.async = true
      document.body.appendChild(script)
    } else if (window.google?.translate?.TranslateElement) {
      initWidget()
    }

    const observer = new MutationObserver(() => {
      cleanGoogleArtifacts()
    })
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class'],
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const handleOutsideClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [open])

  const handleToggle = () => {
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect()
      const menuWidth = 228
      const safeLeft = Math.max(
        8,
        Math.min(window.innerWidth - menuWidth - 8, rect.right - menuWidth),
      )
      setDropdownPos({
        top: rect.bottom + 10,
        left: safeLeft,
      })
    }
    setOpen((prev) => !prev)
  }

  const applyLanguage = (langCode: LangCode) => {
    setCurrentLang(langCode)
    setOpen(false)
    setGoogTransCookie(langCode)
    syncLangLayoutAttributes(langCode)

    const selectEl = document.querySelector<HTMLSelectElement>('.goog-te-combo')
    if (selectEl) {
      selectEl.value = langCode
      selectEl.dispatchEvent(new Event('change', { bubbles: true }))
      setTimeout(() => {
        cleanGoogleArtifacts()
        syncLangLayoutAttributes(langCode)
      }, 150)
      setTimeout(() => {
        cleanGoogleArtifacts()
        syncLangLayoutAttributes(langCode)
      }, 600)
    } else {
      window.location.reload()
    }
  }

  const activeLang = LANGUAGES.find((l) => l.code === currentLang) ?? LANGUAGES[0]

  return (
    <div ref={wrapperRef} className="relative notranslate shrink-0" translate="no">
      {/* Hide Google artifacts + Brand-aware Indic font family & heading size scaling */}
      <style>{`




        #google_translate_element,
        #goog-gt-tt,
        .goog-te-gadget,
        .goog-te-gadget-simple,
        .goog-te-banner-frame,
        .goog-te-balloon-frame,
        .goog-te-spinner-pos,
        .goog-te-spinner,
        .goog-tooltip,
        .goog-tooltip-skiptranslate,
        .VIpgJd-ZVi9od-aZ2wEe-OiiCO,
        .VIpgJd-ZVi9od-aZ2wEe-OiiCO-ti6hGc,
        [class*="VIpgJd-ZVi9od-aZ2wEe"],
        iframe.goog-te-banner-frame,
        iframe.goog-te-balloon-frame,
        iframe.skiptranslate {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          height: 0 !important;
          width: 0 !important;
          max-height: 0 !important;
          max-width: 0 !important;
          overflow: hidden !important;
          pointer-events: none !important;
        }

        html.translated-ltr,
        html.translated-rtl,
        html.translated-ltr body,
        html.translated-rtl body,
        body {
          top: 0 !important;
          margin-top: 0 !important;
          position: static !important;
          max-width: 100vw !important;
          overflow-x: clip !important;
        }

        /* Per-language script fonts */
        html[data-translated-lang="ta"] body,
        html[data-translated-lang="ta"] font,
        html[data-translated-lang="ta"] h1,
        html[data-translated-lang="ta"] h2,
        html[data-translated-lang="ta"] h3,
        html[data-translated-lang="ta"] h4,
        html[data-translated-lang="ta"] h5,
        html[data-translated-lang="ta"] p {
          font-family: "Noto Sans Tamil", "Latha", "Arial Unicode MS", sans-serif !important;
        }

        html[data-translated-lang="hi"] body,
        html[data-translated-lang="hi"] font,
        html[data-translated-lang="hi"] h1,
        html[data-translated-lang="hi"] h2,
        html[data-translated-lang="hi"] h5,
        html[data-translated-lang="hi"] p {
          font-family: "Noto Sans Devanagari", "Mangal", sans-serif !important;
        }

        html[data-translated-lang="te"] body,
        html[data-translated-lang="te"] font,
        html[data-translated-lang="te"] h1,
        html[data-translated-lang="te"] h2,
        html[data-translated-lang="te"] h5,
        html[data-translated-lang="te"] p {
          font-family: "Noto Sans Telugu", sans-serif !important;
        }

        html[data-translated-lang="ml"] body,
        html[data-translated-lang="ml"] font,
        html[data-translated-lang="ml"] h1,
        html[data-translated-lang="ml"] h2,
        html[data-translated-lang="ml"] h5,
        html[data-translated-lang="ml"] p {
          font-family: "Noto Sans Malayalam", sans-serif !important;
        }

        html[data-translated-lang="kn"] body,
        html[data-translated-lang="kn"] font,
        html[data-translated-lang="kn"] h1,
        html[data-translated-lang="kn"] h2,
        html[data-translated-lang="kn"] h5,
        html[data-translated-lang="kn"] p {
          font-family: "Noto Sans Kannada", sans-serif !important;
        }

        /* Scale big headings & prevent Indic translation layout overflow */
        html[data-script-mode="indic"] .chennaiInvestmentsHeading,
        html[data-script-mode="indic"] .ChennaiInvestMents h1,
        html[data-script-mode="indic"] h1 {
          font-size: clamp(1.75rem, 3vw, 2.65rem) !important;
          line-height: 1.25 !important;
          letter-spacing: 0 !important;
        }

        html[data-script-mode="indic"] h1 {
          font-size: clamp(2rem, 3.4vw, 4.5rem) !important;
          line-height: 1.2 !important;
          letter-spacing: 0 !important;
        }

        html[data-script-mode="indic"] h2 {
          font-size: clamp(1.4rem, 2.3vw, 3rem) !important;
          line-height: 1.3 !important;
          letter-spacing: 0 !important;
        }

                html[data-script-mode="indic"] h3 {
          font-size: clamp(1.4rem, 2.3vw, 3rem) !important;
          line-height: 1.3 !important;
          letter-spacing: 0 !important;
        }

        html[data-script-mode="indic"] .chennaiInvestmentsHeadingSub,
        html[data-script-mode="indic"] .ChennaiInvestMents h5 {
          font-size: clamp(0.95rem, 1.35vw, 1.15rem) !important;
          line-height: 1.55 !important;
          letter-spacing: 0 !important;
          max-width: 68ch;
          margin-inline: auto;
        }

        html[data-script-mode="indic"] font,
        html[data-script-mode="indic"] span,
        html[data-script-mode="indic"] a,
        html[data-script-mode="indic"] button,
        html[data-script-mode="indic"] li,
        html[data-script-mode="indic"] p {
          letter-spacing: 0 !important;
          word-break: normal !important;
          overflow-wrap: break-word !important;
        }

        html[data-script-mode="indic"] .Megamenumenuitem,
        html[data-script-mode="indic"] .Megamenumenuitem span,
        html[data-script-mode="indic"] .Megamenulogo1 {
          letter-spacing: 0.25px !important;
          white-space: nowrap !important;
        }


        font[dir="auto"],
font[style*="vertical-align"] {
  all: unset !important;
  font: inherit !important;
  color: inherit !important;
  line-height: inherit !important;
  letter-spacing: inherit !important;
  vertical-align: inherit !important;
}
      `}</style>

      <div id="google_translate_element" aria-hidden="true" />

      <button
        ref={btnRef}
        type="button"
        onClick={handleToggle}
        aria-label="Select Language"
        aria-expanded={open}
        style={{
          borderColor: open ? PRIMARY_COLOR : 'rgba(163, 68, 147, 0.28)',
          background: open
            ? `linear-gradient(135deg, ${PRIMARY_COLOR}, ${SECONDARY_COLOR})`
            : 'rgba(255, 255, 255, 0.94)',
          color: open ? '#ffffff' : SECONDARY_COLOR,
        }}
        className="group inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-[0_6px_20px_-6px_rgba(163,68,147,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-6px_rgba(163,68,147,0.55)] active:scale-95 cursor-pointer shrink-0"
      >
        <svg
          className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
          <path d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
        </svg>
      </button>

      {open && (
        <div
          style={{
            position: 'fixed',
            top: `${dropdownPos.top}px`,
            left: `${dropdownPos.left}px`,
            width: '228px',
            zIndex: 999999,
            borderColor: 'rgba(163, 68, 147, 0.18)',
          }}
          className="notranslate overflow-hidden rounded-2xl border bg-white/98 p-2 text-neutral-900 shadow-[0_20px_50px_-12px_rgba(139,60,130,0.32)] backdrop-blur-xl ring-1 ring-black/5"
          translate="no"
        >
          <div className="flex items-center justify-between px-2.5 py-1.5">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.12em]"
              style={{ color: SECONDARY_COLOR }}
            >
              Language
            </span>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ backgroundColor: HOVER_BG_COLOR, color: PRIMARY_COLOR }}
            >
              {activeLang.native}
            </span>
          </div>

          <div className="mt-1 space-y-1">
            {LANGUAGES.map((lang) => {
              const isSelected = currentLang === lang.code
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => applyLanguage(lang.code)}
                  style={
                    isSelected
                      ? {
                          background: `linear-gradient(135deg, ${PRIMARY_COLOR}, ${SECONDARY_COLOR})`,
                        }
                      : undefined
                  }
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'font-semibold text-white shadow-sm'
                      : 'text-neutral-700 hover:bg-[#f9ebf7] hover:text-[#8b3c82]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="font-medium whitespace-nowrap">{lang.label}</span>
                    <span
                      className={`truncate text-[11px] ${
                        isSelected ? 'text-white/85' : 'text-neutral-400'
                      }`}
                    >
                      {lang.native}
                    </span>
                  </span>

                  {isSelected && (
                    <svg
                      className="h-3.5 w-3.5 shrink-0 text-white"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default PageTranslator
