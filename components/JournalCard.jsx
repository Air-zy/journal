'use client'
import Link from 'next/link'

export default function JournalCard({ entry, onDelete }) {
  const excerpt = (entry.body || '').slice(0, 180).replace(/\n/g, ' ')
  const date = new Date(entry.updatedAt || entry.createdAt).toLocaleString()
  return (
    <article className="p-4 border rounded shadow-sm bg-white dark:bg-gray-800 dark:border-gray-700">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">
            <Link href={`/entry/${entry.id}`}>{entry.title || 'Untitled'}</Link>
          </h3>
          <div className="text-sm text-gray-500">{date}</div>
        </div>
        <div className="flex gap-2">
          <Link href={`/editor/${entry.id}`} className="px-2 py-1 bg-yellow-200 rounded">Edit</Link>
          <button onClick={() => onDelete(entry.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">{excerpt}{entry.body && entry.body.length > 180 ? '…' : ''}</p>
      {entry.tags && entry.tags.length > 0 && (
        <div className="mt-3 flex gap-2">
          {entry.tags.map(t => <span key={t} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">{t}</span>)}
        </div>
      )}
    </article>
  )
}
