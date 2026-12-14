import { useState } from 'react'

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (query.trim()) onSearch(query.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Film veya dizi ara... (ör. Interstellar)"
        className="flex-1 rounded-lg bg-slate-800 px-4 py-3 outline-none ring-amber-500 placeholder:text-slate-500 focus:ring-2"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-amber-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-50"
      >
        {loading ? 'Aranıyor...' : 'Ara'}
      </button>
    </form>
  )
}
