'use client'

import React from 'react'

interface AutoShrinkTextProps {
  text?: string
  baseSize?: number
  minSize?: number
  maxChars?: number
  className?: string
  maxLines?: number
  width?: string
  align?: 'left' | 'center' | 'right'
}

const AutoShrinkText: React.FC<AutoShrinkTextProps> = ({
  text = '',
  baseSize = 72,
  minSize = 42,
  maxChars = 20,
  className = '',
  maxLines = 2,
  width = '100%',
  align = 'center',
}) => {
  const length = text?.length || 0

  const calculateFontSize = () => {
    if (length <= maxChars) return baseSize
    const excessLength = length - maxChars
    const reduction = Math.floor(excessLength / 2)
    return Math.max(minSize, baseSize - reduction)
  }

  const fontSize = calculateFontSize()

  return (
    <h3
      className={`autoShrinkText overflow-hidden transition-all duration-200 ${className}`}
      style={{
        // Desktop-la fontSize, Mobile-la automatic-ah smaller size edukum
        fontSize: `clamp(24px, 5vw, ${fontSize}px)`,
        width,
        lineHeight: 1.15,
        margin: '0 auto',
        textAlign: align,
        display: '-webkit-box',
        WebkitLineClamp: maxLines,
        WebkitBoxOrient: 'vertical',
        overflowWrap: 'anywhere',
      }}
      title={text}
    >
      {text}
    </h3>
  )
}

export default AutoShrinkText