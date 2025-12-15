'use client'
import { useEffect, useState } from 'react'
import { getAllEntries, deleteEntry } from '../lib/storage'
import JournalCard from '../components/JournalCard'
import Link from 'next/link'

export default function Dashboard() {
  const [entries, setEntries] = useState([])
  const [query, setQuery] = useState('')
  const [tagFilter, setTagFilter] = useState('')

  useEffect(() => {
    setEntries(getAllEntries())
  }, [])

  function refresh() { setEntries(getAllEntries()) }

  const handleDelete = (id) => {
    if (!confirm('Delete this entry?')) return;
    deleteEntry(id)
    refresh()
  }

  const uniqueTags = Array.from(new Set(entries.flatMap(e => e.tags || []))).filter(Boolean)

  const filtered = entries.filter(e => {
    const matchesQuery = query.trim() === '' || ((e.title||'') + ' ' + (e.body||'')).toLowerCase().includes(query.toLowerCase())
    const matchesTag = tagFilter === '' || (e.tags || []).includes(tagFilter)
    return matchesQuery && matchesTag
  })

  return (
    <div>
      <div className="mb-6 flex gap-3 items-center">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search entries" className="flex-1 px-3 py-2 border rounded" />
        <select value={tagFilter} onChange={e => setTagFilter(e.target.value)} className="px-3 py-2 border rounded">
          <option value=''>All tags</option>
          {uniqueTags.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <Link href="/editor/new" className="px-3 py-2 bg-blue-500 text-white rounded">New</Link>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No entries yet. Click <Link href="/editor/new" className="text-blue-500 underline">New Entry</Link> to create one.</p>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          {filtered.map(e => <JournalCard key={e.id} entry={e} onDelete={handleDelete} />)}
        </div>
      )}
    </div>
  )
}
