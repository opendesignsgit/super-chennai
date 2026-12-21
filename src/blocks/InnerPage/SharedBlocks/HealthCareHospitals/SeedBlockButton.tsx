// 'use client'

// import React, { useState } from 'react'
// import { Button, useDocumentInfo, useFormFields } from '@payloadcms/ui'

// export default function SeedBlockButton() {
//   const { id, collectionSlug } = useDocumentInfo()
//   const path = useFormFields(([_, f]) => f?.path) // optional if needed
//   const [status, setStatus] = useState<string | null>(null)
//   const [loading, setLoading] = useState(false)

//   const handleSeed = async () => {
//     if (!id) {
//       setStatus('Save the document first to get a Doc ID.')
//       return
//     }

//     // Block index from field path like "layout.2.seedButton"
//     const match = typeof path === 'string' ? path.match(/layout\.(\d+)/) : null
//     const blockIndex = match ? Number(match[1]) : 0

//     setLoading(true)
//     setStatus(null)

//     try {
//       const res = await fetch('/api/seed-cuisine-block', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         credentials: 'include',
//         body: JSON.stringify({
//           collection: collectionSlug ?? 'pages',
//           docId: id,
//           blockIndex,
//         }),
//       })
//       const data = await res.json()
//       if (!res.ok) throw new Error(data.error || 'Seed failed')
//       setStatus(`Seeded ${data.seededCategories} categories. Reload doc to view.`)
//     } catch (err: any) {
//       setStatus(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div style={{ marginBottom: 12 }}>
//       <Button type="button" onClick={handleSeed} disabled={loading}>
//         {loading ? 'Seeding...' : 'Seed Cuisine JSON into Block'}
//       </Button>
//       {status && <p style={{ marginTop: 6, fontSize: 13 }}>{status}</p>}
//     </div>
//   )
// }
