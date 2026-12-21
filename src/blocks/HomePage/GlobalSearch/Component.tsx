/* eslint-disable @next/next/no-img-element */
'use client'

import { useRouter } from 'next/navigation'
import React, { useCallback, useRef, useState } from 'react'
import { FaMicrophone, FaMicrophoneSlash } from 'react-icons/fa'
import Loader from 'src/components/Loader/loader'
import CloseMenuIcon from '../../../assets/images/HomePage-Images/Icons/close-x.svg'
import { buildSearchUrl } from './buildSearchUrl'
import { SearchFilters } from './Components/SearchFilters'
import { SuggestionsDropdown } from './Components/SuggestionsDropdown'
import { SEARCH_CONFIG } from './search.config'
import type { GlobalSearchProps } from './search.types'
import { useSearchSuggestions } from './useSearchSuggestions'
import { useVoiceSearch } from './useVoiceSearch'
import './style.css'

export default function GlobalSearch({
  onClose,
  placeholderText,
  buttonText,
  enableFilters = false,
  filters = [],
  searchRoute = SEARCH_CONFIG.route,
  suggestionsEndpoint = SEARCH_CONFIG.suggestionsEndpoint,
}: GlobalSearchProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const formRef = useRef<HTMLFormElement | null>(null)

  const { suggestions, isOpen, setIsOpen, closeSuggestions } = useSearchSuggestions(
    searchTerm,
    suggestionsEndpoint,
  )

  const submitFormAfterDelay = useCallback((delayMs: number) => {
    inputRef.current?.focus()
    window.setTimeout(() => {
      formRef.current?.requestSubmit()
    }, delayMs)
  }, [])

  const { isListening, isSupported, popupMessage, toggleListening } = useVoiceSearch({
    onTranscript: (transcript) => {
      setSearchTerm(transcript)
      submitFormAfterDelay(SEARCH_CONFIG.voiceSubmitDelayMs)
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    closeSuggestions()

    const url = buildSearchUrl({
      baseRoute: searchRoute,
      query: searchTerm,
      filters: selectedFilters,
      enableFilters,
    })

    router.push(url)
  }

  const handleFilterChange = (label: string, value: string) => {
    setSelectedFilters((prev) => ({ ...prev, [label]: value }))
  }

  const handleSuggestionSelect = (title: string) => {
    setSearchTerm(title)
    closeSuggestions()
    submitFormAfterDelay(SEARCH_CONFIG.suggestionSubmitDelayMs)
  }

  return (
    <div className="formsSection">
      <div className="searchInputFormbanner mobileSearchContainer">
        <form className="searchInputForm" onSubmit={handleSubmit} ref={formRef}>
          <input
            ref={inputRef}
            placeholder={placeholderText}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setIsOpen(true)
            }}
          />

          {isOpen && (
            <SuggestionsDropdown items={suggestions} onSelect={handleSuggestionSelect} />
          )}

          {enableFilters && (
            <SearchFilters
              filters={filters}
              values={selectedFilters}
              onChange={handleFilterChange}
            />
          )}

          <div className="buttonGroup">
            <button type="submit" disabled={loading}>
              {loading ? <Loader /> : buttonText}
            </button>
          </div>

          {isSupported && (
            <button
              type="button"
              className={`micButton ${isListening ? 'listening' : ''}`}
              onClick={toggleListening}
              title="Voice Search"
              aria-label="Voice Search"
            >
              {isListening ? <FaMicrophoneSlash /> : <FaMicrophone />}
              {popupMessage && <div className="voice-popup">{popupMessage}</div>}
            </button>
          )}
        </form>
      </div>

      {onClose && (
        <div className="mobileCloseButtoniMAGE" onClick={onClose}>
          <img src={CloseMenuIcon.src} alt="Close search" />
        </div>
      )}
    </div>
  )
}