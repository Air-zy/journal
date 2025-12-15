'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { getEntry, upsertEntry } from '../../../lib/storage'

export default function EditorPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id

  const [entry, setEntry] = useState({ title: '', body: '', tags: [] })
  const [tagsInput, setTagsInput] = useState('')

  useEffect(() => {
    if (!id) return

    if (id === 'new') {
      setEntry({ title: '', body: '', tags: [] })
      setTagsInput('')
      return
    }

    const e = getEntry(id)
    if (!e) {
      router.push('/')
      return
    }

    setEntry(e)
    setTagsInput((e.tags || []).join(', '))
  }, [id, router])

  function save() {
    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)

    const saved = upsertEntry({ ...entry, tags })
    router.push(`/entry/${saved.id}`)
  }

  return (
    <div>
      <div className="mb-4 flex gap-3">
        <Link href="/" className="px-2 py-1 border rounded">Back</Link>
        <button onClick={save} className="px-3 py-1 bg-green-500 text-white rounded">
          Save
        </button>
      </div>

      <input
        className="w-full mb-3 px-3 py-2 border rounded"
        placeholder="Title"
        value={entry.title}
        onChange={e => setEntry({ ...entry, title: e.target.value })}
      />

      <textarea
        className="w-full h-64 px-3 py-2 border rounded"
        placeholder="Write..."
        value={entry.body}
        onChange={e => setEntry({ ...entry, body: e.target.value })}
      />

      <input
        className="w-full mt-3 px-3 py-2 border rounded"
        placeholder="tags, comma, separated"
        value={tagsInput}
        onChange={e => setTagsInput(e.target.value)}
      />
    </div>
  )
}
