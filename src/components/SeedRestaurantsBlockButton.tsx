'use client'

import React, { useState } from 'react'
import { Button, useDocumentInfo, useField } from '@payloadcms/ui'

export default function SeedRestaurantsBlockButton({ path: propPath }: { path?: string }) {
  const { id, collectionSlug } = useDocumentInfo()
  const field = useField({ path: propPath ?? '' })
  const fieldPath = propPath || (field as any)?.path || ''

  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSeed = async () => {
    if (!id) {
      setStatus('Save the document first to get a Doc ID.')
      return
    }

    const match = typeof fieldPath === 'string' ? fieldPath.match(/layout\.(\d+)/) : null
    const blockIndex = match ? Number(match[1]) : 0

    setLoading(true)
    setStatus(null)

    try {
      const res = await fetch('/api/seed-restaurants-block', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          collection: collectionSlug ?? 'pages',
          docId: id,
          blockIndex,
        }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) throw new Error(data.error || `Seed failed (${res.status})`)
      setStatus(
        `Seeded ${data.seededSections} sections (${data.seededRestaurants} restaurants). Reload doc to view.`,
      )
    } catch (err: any) {
      setStatus(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ marginBottom: 12 }}>
      <Button type="button" onClick={handleSeed} disabled={loading}>
        {loading ? 'Seeding...' : 'Seed Restaurants JSON into Block'}
      </Button>
      {status && <p style={{ marginTop: 6, fontSize: 13 }}>{status}</p>}
    </div>
  )
}