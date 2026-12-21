'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { SEARCH_CONFIG } from './search.config'

type SpeechResultAlternative = { transcript: string }
type SpeechResultList = { 0: { 0: SpeechResultAlternative } }
type SpeechEventLike = { results: SpeechResultList }

type SpeechRecognitionLike = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start: () => void
  stop: () => void
  onresult: ((event: SpeechEventLike) => void) | null
  onerror: ((event: unknown) => void) | null
  onend: (() => void) | null
}

type UseVoiceSearchOptions = {
  onTranscript: (transcript: string) => void
}

function playCue(action: 'start' | 'stop') {
  try {
    const audio = new Audio(SEARCH_CONFIG.sounds[action])
    void audio.play().catch(() => {})
  } catch {
    // Ignore audio restrictions in headless/restricted browsers
  }
}

export function useVoiceSearch({ onTranscript }: UseVoiceSearchOptions) {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const [popupMessage, setPopupMessage] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const callbackRef = useRef(onTranscript)
  callbackRef.current = onTranscript

  const showPopup = useCallback((message: string) => {
    setPopupMessage(message)
    window.setTimeout(() => setPopupMessage(null), SEARCH_CONFIG.popupDurationMs)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike
      webkitSpeechRecognition?: new () => SpeechRecognitionLike
    }
    const RecognitionCtor = win.SpeechRecognition ?? win.webkitSpeechRecognition
    if (!RecognitionCtor) return

    const recognition = new RecognitionCtor()
    const lang = SEARCH_CONFIG.supportedSpeechLangs.includes(
      navigator.language as (typeof SEARCH_CONFIG.supportedSpeechLangs)[number],
    )
      ? navigator.language
      : SEARCH_CONFIG.fallbackSpeechLang

    recognition.lang = lang
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript
      if (transcript) {
        callbackRef.current(transcript)
      }
      setIsListening(false)
    }

    recognition.onerror = (err) => {
      console.error('Speech recognition error:', err)
      setIsListening(false)
    }

    recognition.onend = () => setIsListening(false)

    recognitionRef.current = recognition
    setIsSupported(true)

    return () => {
      recognition.stop()
      recognitionRef.current = null
    }
  }, [])

  const toggleListening = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition) return

    if (isListening) {
      recognition.stop()
      setIsListening(false)
      showPopup('Voice recognition stopped')
      playCue('stop')
    } else {
      recognition.start()
      setIsListening(true)
      showPopup("I'm listening... Tell me what you need")
      playCue('start')
    }
  }, [isListening, showPopup])

  return { isListening, isSupported, popupMessage, toggleListening }
}