export const normalizeText = (str: string): string =>
  str.toLowerCase().trim().replace(/\s+/g, ' ')

export const extractDeepText = (data: unknown): string => {
  if (!data) return ''
  if (typeof data === 'string') return `${data} `

  if (Array.isArray(data)) {
    return data.map(extractDeepText).join('')
  }

  if (typeof data === 'object') {
    return Object.values(data).map(extractDeepText).join('')
  }

  return ''
}