'use client'

import React, { useState } from 'react'
import { Button, toast } from '@payloadcms/ui'

export const SeedFooterTopLinksButton: React.FC = () => {
  const [loading, setLoading] = useState(false)

  const handleSeed = async () => {
    const confirmed = window.confirm(
      'Replace Footer Top Section Links with default seed data?',
    )
    if (!confirmed) return

    setLoading(true)
    try {
      const res = await fetch('/api/seed-footer-top-links', {
        method: 'POST',
        credentials: 'include',
      })
      const data = await res.json()

      if (!res.ok) {
        toast.error(data?.error || 'Failed to seed footer links')
        return
      }

      toast.success(
        `Seeded ${data.seededCategories} categories (${data.totalLinks} links). Refreshing...`,
      )
      setTimeout(() => window.location.reload(), 800)
    } catch {
      toast.error('Network error while seeding footer links')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ marginBottom: '16px' }}>
      <Button
        type="button"
        buttonStyle="secondary"
        disabled={loading}
        onClick={handleSeed}
      >
        {loading ? 'Seeding Top Links...' : 'Seed Top Section Links'}
      </Button>
    </div>
  )
}