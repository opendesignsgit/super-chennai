export const SEARCH_CONFIG = {
  route: '/search',
  suggestionsEndpoint: '/api/getAllSuggestions',
  supportedSpeechLangs: ['en-US', 'hi-IN', 'ta-IN', 'te-IN', 'ml-IN', 'kn-IN'] as const,
  fallbackSpeechLang: 'en-US',
  sounds: {
    start: '/sounds/start.mp3',
    stop: '/sounds/stop.mp3',
  },
  voiceSubmitDelayMs: 500,
  suggestionSubmitDelayMs: 300,
  popupDurationMs: 2500,
  maxSuggestions: 8,
} as const