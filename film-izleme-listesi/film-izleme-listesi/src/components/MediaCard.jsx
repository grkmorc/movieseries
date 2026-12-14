import { useState } from 'react'
import Poster from './Poster'
import StarRating from './StarRating'
import { STATUSES } from '../constants'

export default function MediaCard({ item, onUpdate, onRemove }) {
  const [editingNote, setEditingNote] = useState(false)
  const [note, setNote] = useState(item.note || '')

  function saveNote() {
    onUpdate(item.id, { note: note.trim() })
    setEditingNote(false)
  }

  return (
    <div className="flex gap-4 rounded-xl bg-slate-900 p-3">
      <Poster src={item.poster} title={item.title} className="h-36 w-24 shrink-0 rounded-lg" />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold">{item.title}</h3>
            <p className="text-xs text-slate-400">
              {item.type} {item.year && `· ${item.year}`}
            </p>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="text-slate-500 hover:text-red-400"
            title="Listeden çıkar"
          >
            🗑️
          </button>
        </div>

        {item.status === 'izlendi' && (
          <div className="mt-1">
            <StarRating value={item.rating || 0} onChange={(rating) => onUpdate(item.id, { rating })} />
          </div>
        )}

        {editingNote ? (
          <div className="mt-2 flex gap-2">
            <input
              autoFocus
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && saveNote()}
              placeholder="Kısa bir not..."
              className="flex-1 rounded bg-slate-800 px-2 py-1 text-sm outline-none"
            />
            <button onClick={saveNote} className="text-sm text-amber-400">Kaydet</button>
          </div>
        ) : (
          <button
            onClick={() => setEditingNote(true)}
            className="mt-2 line-clamp-2 text-left text-sm text-slate-400 hover:text-slate-200"
          >
            {item.note ? `📝 ${item.note}` : '+ Not ekle'}
          </button>
        )}

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {STATUSES.filter((s) => s.key !== item.status).map((s) => (
            <button
              key={s.key}
              onClick={() => onUpdate(item.id, { status: s.key })}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs hover:bg-slate-700"
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
