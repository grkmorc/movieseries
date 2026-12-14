import { useState } from 'react'

// API anahtarı yoksa ya da aranan şey TMDB'de bulunmazsa elle ekleme formu
export default function ManualAddForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [type, setType] = useState('Film')
  const [year, setYear] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd(
      { id: `manual-${Date.now()}`, title: title.trim(), type, year, poster: null },
      'izlenecek',
    )
    setTitle('')
    setYear('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Film/dizi adı"
        className="min-w-40 flex-1 rounded-lg bg-slate-800 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500"
      />
      <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-lg bg-slate-800 px-3 py-2">
        <option>Film</option>
        <option>Dizi</option>
      </select>
      <input
        value={year}
        onChange={(e) => setYear(e.target.value.replace(/\D/g, '').slice(0, 4))}
        placeholder="Yıl"
        className="w-20 rounded-lg bg-slate-800 px-3 py-2 outline-none"
      />
      <button className="rounded-lg bg-slate-700 px-4 py-2 font-medium hover:bg-slate-600">Ekle</button>
    </form>
  )
}
