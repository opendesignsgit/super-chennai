// 'use client'

// import React, { useEffect, useRef, useState } from 'react'

// declare global {
//   interface Window {
//     google?: {
//       translate?: {
//         TranslateElement: {
//           new (
//             options: {
//               pageLanguage: string
//               includedLanguages?: string
//               layout?: number
//               autoDisplay?: boolean
//             },
//             elementId: string,
//           ): void
//           InlineLayout?: {
//             SIMPLE?: number
//             HORIZONTAL?: number
//             VERTICAL?: number
//           }
//         }
//       }
//     }
//     googleTranslateElementInit?: () => void
//   }
// }

// const LANGUAGES = [
//   { code: 'en', label: 'English', native: 'EN' },
//   { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
//   { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
//   { code: 'te', label: 'Telugu', native: 'తెలుగు' },
//   { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
//   { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
// ]

// const INCLUDED_LANGUAGES = LANGUAGES.map((l) => l.code).join(',')

// function setGoogTransCookie(langCode: string) {
//   const sourceLang = 'en'
//   const cookieValue = langCode === sourceLang ? '' : `/${sourceLang}/${langCode}`

//   if (!cookieValue) {
//     document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
//     document.cookie = `googtrans=; path=/; domain=${window.location.hostname}; expires=Thu, 01 Jan 1970 00:00:00 GMT`
//   } else {
//     document.cookie = `googtrans=${cookieValue}; path=/`
//     document.cookie = `googtrans=${cookieValue}; path=/; domain=${window.location.hostname}`
//   }
// }

// function getCurrentLangFromCookie(): string {
//   if (typeof document === 'undefined') return 'en'
//   const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/)
//   if (!match?.[1]) return 'en'
//   const parts = match[1].split('/')
//   return parts[2] || 'en'
// }

// function cleanGoogleArtifacts() {
//   if (document.body.style.top && document.body.style.top !== '0px') {
//     document.body.style.top = '0px'
//   }

//   const selectors = [
//     '#goog-gt-tt',
//     '.VIpgJd-yAWNEb-L7lbkb',
//     '.VIpgJd-yAWNEb-hvhgNd',
//     '.goog-te-spinner-pos',
//     '.goog-te-balloon-frame',
//     '.goog-te-banner-frame',
//     '.goog-tooltip',
//     '.goog-tooltip-skiptranslate',
//     '.VIpgJd-ZVi9od-aZ2wEe-OiiCO',
//   '.VIpgJd-ZVi9od-aZ2wEe-OiiCO-ti6hGc',
//   '[class*="VIpgJd-ZVi9od-aZ2wEe"]',
//   ]

//   for (const sel of selectors) {
//     document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
//       if (el.id === 'goog-gt-tt') {
//         el.remove()
//         return
//       }
//       el.style.setProperty('display', 'none', 'important')
//       el.style.setProperty('visibility', 'hidden', 'important')
//       el.style.setProperty('opacity', '0', 'important')
//       el.style.setProperty('pointer-events', 'none', 'important')
//     })
//   }
// }

// export const PageTranslator: React.FC = () => {
//   const [currentLang, setCurrentLang] = useState<string>('en')
//   const [open, setOpen] = useState(false)
//   const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number }>({
//     top: 0,
//     left: 0,
//   })
//   const btnRef = useRef<HTMLButtonElement | null>(null)
//   const wrapperRef = useRef<HTMLDivElement | null>(null)

//   useEffect(() => {
//     setCurrentLang(getCurrentLangFromCookie())
//     cleanGoogleArtifacts()

//     const initWidget = () => {
//       if (window.google?.translate?.TranslateElement) {
//         const container = document.getElementById('google_translate_element')
//         if (container) container.innerHTML = ''

//         new window.google.translate.TranslateElement(
//           {
//             pageLanguage: 'en',
//             includedLanguages: INCLUDED_LANGUAGES,
//             autoDisplay: false,
//           },
//           'google_translate_element',
//         )
//       }
//       cleanGoogleArtifacts()
//     }

//     window.googleTranslateElementInit = initWidget

//     const existingScript = document.getElementById('google-translate-script')
//     if (!existingScript) {
//       const script = document.createElement('script')
//       script.id = 'google-translate-script'
//       script.src =
//         'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
//       script.async = true
//       document.body.appendChild(script)
//     } else if (window.google?.translate?.TranslateElement) {
//       initWidget()
//     }

//     const observer = new MutationObserver(() => {
//       cleanGoogleArtifacts()
//     })
//     observer.observe(document.body, {
//       childList: true,
//       subtree: true,
//       attributes: true,
//       attributeFilter: ['style', 'class'],
//     })

//     return () => observer.disconnect()
//   }, [])

//   useEffect(() => {
//     if (!open) return
//     const handleOutsideClick = (e: MouseEvent) => {
//       if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
//         setOpen(false)
//       }
//     }
//     document.addEventListener('mousedown', handleOutsideClick)
//     return () => document.removeEventListener('mousedown', handleOutsideClick)
//   }, [open])

//   const handleToggle = () => {
//     if (!open && btnRef.current) {
//       const rect = btnRef.current.getBoundingClientRect()
//       const menuWidth = 208
//       const safeLeft = Math.max(8, Math.min(window.innerWidth - menuWidth - 8, rect.right - menuWidth))
//       setDropdownPos({
//         top: rect.bottom + 8,
//         left: safeLeft,
//       })
//     }
//     setOpen((prev) => !prev)
//   }

//   const applyLanguage = (langCode: string) => {
//     setCurrentLang(langCode)
//     setOpen(false)
//     setGoogTransCookie(langCode)

//     const selectEl = document.querySelector<HTMLSelectElement>('.goog-te-combo')
//     if (selectEl) {
//       selectEl.value = langCode
//       selectEl.dispatchEvent(new Event('change', { bubbles: true }))
//       setTimeout(cleanGoogleArtifacts, 120)
//       setTimeout(cleanGoogleArtifacts, 500)
//     } else {
//       window.location.reload()
//     }
//   }

// const activeLang = LANGUAGES.find((l) => l.code === currentLang) ?? {
//   code: 'en',
//   label: 'English',
//   native: 'EN',
// }

//   return (
//     <div ref={wrapperRef} className="relative notranslate shrink-0" translate="no">
//       {/* Hide all Google Translate banners, loaders, spinners, tooltips & body shift */}
//       <style>{`
//         #google_translate_element,
//         #goog-gt-tt,
//         .goog-te-gadget,
//         .goog-te-gadget-simple,
//         .goog-te-banner-frame,
//         .goog-te-balloon-frame,
//         .goog-te-spinner-pos,
//         .goog-te-spinner,
//         .goog-tooltip,
//         .goog-tooltip-skiptranslate,
//         .skiptranslate,
//         iframe.goog-te-banner-frame,
//         iframe.goog-te-balloon-frame,
//         iframe.skiptranslate {
//           display: none !important;
//           visibility: hidden !important;
//           opacity: 0 !important;
//           height: 0 !important;
//           width: 0 !important;
//           max-height: 0 !important;
//           max-width: 0 !important;
//           overflow: hidden !important;
//           pointer-events: none !important;
//         }
//         body {
//           top: 0 !important;
//           position: static !important;
//         }
//       `}</style>

//       <div id="google_translate_element" aria-hidden="true" />

//       <button
//         ref={btnRef}
//         type="button"
//         onClick={handleToggle}
//         aria-label="Select Language"
//         aria-expanded={open}
//         className="group inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-neutral-800 shadow-sm backdrop-blur-xs transition-all duration-200 hover:border-neutral-300 hover:bg-neutral-50 hover:shadow active:scale-[0.98] cursor-pointer whitespace-nowrap"
//       >
//         <span className="flex h-4 w-4 items-center justify-center rounded-full bg-neutral-100 text-[11px] text-neutral-700 group-hover:bg-neutral-200/80 transition-colors">
//           🌐
//         </span>
//         <span className="tracking-tight font-semibold text-neutral-900">{activeLang.label}</span>
//         <svg
//           className={`h-3.5 w-3.5 text-neutral-500 transition-transform duration-200 ${
//             open ? 'rotate-180 text-neutral-800' : ''
//           }`}
//           viewBox="0 0 20 20"
//           fill="currentColor"
//           aria-hidden="true"
//         >
//           <path
//             fillRule="evenodd"
//             d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
//             clipRule="evenodd"
//           />
//         </svg>
//       </button>

//       {open && (
//         <div
//           style={{
//             position: 'fixed',
//             top: `${dropdownPos.top}px`,
//             left: `${dropdownPos.left}px`,
//             width: '208px',
//             zIndex: 999999,
//           }}
//           className="notranslate overflow-hidden rounded-xl border border-neutral-200/90 bg-white p-1.5 text-neutral-900 shadow-2xl ring-1 ring-black/5"
//           translate="no"
//         >
//           <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
//             Translate Page
//           </div>

//           <div className="mt-0.5 space-y-0.5">
//             {LANGUAGES.map((lang) => {
//               const isSelected = currentLang === lang.code
//               return (
//                 <button
//                   key={lang.code}
//                   type="button"
//                   onClick={() => applyLanguage(lang.code)}
//                   className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-all duration-150 cursor-pointer ${
//                     isSelected
//                       ? 'bg-neutral-900 font-semibold text-white shadow-2xs'
//                       : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950'
//                   }`}
//                 >
//                   <span className="flex items-center gap-2">
//                     <span className="font-medium">{lang.label}</span>
//                     <span
//                       className={`text-[11px] ${
//                         isSelected ? 'text-neutral-300' : 'text-neutral-400'
//                       }`}
//                     >
//                       {lang.native}
//                     </span>
//                   </span>

//                   {isSelected && (
//                     <svg
//                       className="h-3.5 w-3.5 text-white shrink-0"
//                       viewBox="0 0 20 20"
//                       fill="currentColor"
//                       aria-hidden="true"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
//                         clipRule="evenodd"
//                       />
//                     </svg>
//                   )}
//                 </button>
//               )
//             })}
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default PageTranslator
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

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'EN' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
]

const INCLUDED_LANGUAGES = LANGUAGES.map((l) => l.code).join(',')

function setGoogTransCookie(langCode: string) {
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

function getCurrentLangFromCookie(): string {
  if (typeof document === 'undefined') return 'en'
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/)
  if (!match?.[1]) return 'en'
  const parts = match[1].split('/')
  return parts[2] || 'en'
}

function syncLangLayoutAttributes(langCode: string) {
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
      if (el.id === 'goog-gt-tt') {
        el.remove()
        return
      }
      el.style.setProperty('display', 'none', 'important')
      el.style.setProperty('visibility', 'hidden', 'important')
      el.style.setProperty('opacity', '0', 'important')
      el.style.setProperty('pointer-events', 'none', 'important')
    })
  }
}

export const PageTranslator: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<string>('en')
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

    const existingScript = document.getElementById('google-translate-script')
    if (!existingScript) {
      const script = document.createElement('script')
      script.id = 'google-translate-script'
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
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
      const menuWidth = 216
      const safeLeft = Math.max(8, Math.min(window.innerWidth - menuWidth - 8, rect.right - menuWidth))
      setDropdownPos({
        top: rect.bottom + 8,
        left: safeLeft,
      })
    }
    setOpen((prev) => !prev)
  }

  const applyLanguage = (langCode: string) => {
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

  const activeLang = LANGUAGES.find((l) => l.code === currentLang) ?? {
    code: 'en',
    label: 'English',
    native: 'EN',
  }

  return (
    <div ref={wrapperRef} className="relative notranslate shrink-0" translate="no">
      {/* Hide Google artifacts & prevent Tamil/Indic script translation from breaking page layout */}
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

        /* Keep inline translated font wrappers from breaking flex/grid/button alignment */
        html[data-script-mode="indic"] font,
        html[data-script-mode="indic"] span,
        html[data-script-mode="indic"] a,
        html[data-script-mode="indic"] button,
        html[data-script-mode="indic"] li {
          line-height: 1.45 !important;
          letter-spacing: normal !important;
          word-break: normal !important;
          overflow-wrap: break-word !important;
        }

        html[data-script-mode="indic"] p,
        html[data-script-mode="indic"] h1,
        html[data-script-mode="indic"] h2,
        html[data-script-mode="indic"] h3,
        html[data-script-mode="indic"] h4,
        html[data-script-mode="indic"] h5,
        html[data-script-mode="indic"] h6,
        html[data-script-mode="indic"] div {
          line-height: 1.5 !important;
          letter-spacing: normal !important;
          word-break: normal !important;
          overflow-wrap: break-word !important;
        }

        html[data-script-mode="indic"] .Megamenumenuitem,
        html[data-script-mode="indic"] .Megamenumenuitem span,
        html[data-script-mode="indic"] .Megamenulogo1 {
          letter-spacing: 0.5px !important;
          white-space: nowrap !important;
        }
      `}</style>

      <div id="google_translate_element" aria-hidden="true" />

      <button
        ref={btnRef}
        type="button"
        onClick={handleToggle}
        aria-label="Select Language"
        aria-expanded={open}
        className="group inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-neutral-800 shadow-sm backdrop-blur-xs transition-all duration-200 hover:border-neutral-300 hover:bg-neutral-50 hover:shadow active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 leading-none"
      >
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[11px] text-neutral-700 group-hover:bg-neutral-200/80 transition-colors">
          🌐
        </span>
        <span className="font-semibold text-neutral-900 whitespace-nowrap">
          {activeLang.label}
        </span>
        <svg
          className={`h-3.5 w-3.5 shrink-0 text-neutral-500 transition-transform duration-200 ${
            open ? 'rotate-180 text-neutral-800' : ''
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && (
        <div
          style={{
            position: 'fixed',
            top: `${dropdownPos.top}px`,
            left: `${dropdownPos.left}px`,
            width: '216px',
            zIndex: 999999,
          }}
          className="notranslate overflow-hidden rounded-xl border border-neutral-200/90 bg-white p-1.5 text-neutral-900 shadow-2xl ring-1 ring-black/5"
          translate="no"
        >
          <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Translate Page
          </div>

          <div className="mt-0.5 space-y-0.5">
            {LANGUAGES.map((lang) => {
              const isSelected = currentLang === lang.code
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => applyLanguage(lang.code)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-neutral-900 font-semibold text-white shadow-2xs'
                      : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="font-medium whitespace-nowrap">{lang.label}</span>
                    <span
                      className={`truncate text-[11px] ${
                        isSelected ? 'text-neutral-300' : 'text-neutral-400'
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