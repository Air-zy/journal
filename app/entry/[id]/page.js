'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { getEntry, deleteEntry } from '../../../lib/storage'

export default function EntryPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id

  const [entry, setEntry] = useState(null)

  useEffect(() => {
    if (!id) return

    const e = getEntry(id)
    if (!e) {
      router.push('/')
      return
    }

    setEntry(e)
  }, [id, router])

  if (!entry) return null

  return (
    <article>
      <div className="mb-4 flex gap-3">
        <Link href="/" className="px-2 py-1 border rounded">Back</Link>
        <Link href={`/editor/${entry.id}`} className="px-2 py-1 bg-yellow-300 rounded">Edit</Link>
        <button
          onClick={() => {
            if (confirm('Delete this entry?')) {
              deleteEntry(entry.id)
              router.push('/')
            }
          }}
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>

      <h1 className="text-2xl font-bold">{entry.title || 'Untitled'}</h1>
      <p className="text-sm text-gray-500">
        {new Date(entry.updatedAt).toLocaleString()}
      </p>

      <pre className="mt-4 whitespace-pre-wrap">{entry.body}</pre>
    </article>
  )
}
