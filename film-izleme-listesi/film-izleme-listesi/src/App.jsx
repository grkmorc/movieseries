import { useMemo, useState } from 'react'
import SearchBar from './components/SearchBar'
import SearchResults from './components/SearchResults'
import MediaCard from './components/MediaCard'
import ManualAddForm from './components/ManualAddForm'
import { useLocalStorage } from './hooks/useLocalStorage'
import { searchMedia, hasApiKey } from './api/tmdb'
import { STATUSES } from './constants'

export default function App() {
  const [list, setList] = useLocalStorage('watchlist', [])
  const [activeTab, setActiveTab] = useState('izlenecek')
  const [typeFilter, setTypeFilter] = useState('Tümü')

  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showManual, setShowManual] = useState(!hasApiKey)

  async function handleSearch(query) {
    setLoading(true)
    setError('')
    try {
      setResults(await searchMedia(query))
    } catch (err) {
      setError(err.message)
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  function addItem(item, status) {
    if (list.some((i) => i.id === item.id)) return
    setList([{ ...item, status, rating: 0, note: '', addedAt: Date.now() }, ...list])
    setActiveTab(status)
  }

  function updateItem(id, changes) {
    setList(list.map((i) => (i.id === id ? { ...i, ...changes } : i)))
  }

  function removeItem(id) {
    setList(list.filter((i) => i.id !== id))
  }

  const counts = useMemo(() => {
    const c = {}
    STATUSES.forEach((s) => (c[s.key] = list.filter((i) => i.status === s.key).length))
    return c
  }, [list])

  const visibleItems = list.filter(
    (i) => i.status === activeTab && (typeFilter === 'Tümü' || i.type === typeFilter),
  )

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">
          🎬 Film <span className="text-amber-400">İzleme</span> Listesi
        </h1>
        <p className="mt-2 text-slate-400">İzleyeceğin, izlediğin ve bitirdiğin her şey tek yerde.</p>
      </header>

      {/* Özet kartları */}
      <div className="mb-6 grid grid-cols-3 gap-3">
        {STATUSES.map((s) => (
          <div key={s.key} className="rounded-xl bg-slate-900 p-4 text-center">
            <div className="text-2xl font-bold text-amber-400">{counts[s.key]}</div>
            <div className="text-sm text-slate-400">{s.emoji} {s.label}</div>
          </div>
        ))}
      </div>

      {/* Arama */}
      {hasApiKey ? (
        <SearchBar onSearch={handleSearch} loading={loading} />
      ) : (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-200">
          TMDB API anahtarı bulunamadı. Arama için <code>.env</code> dosyasına{' '}
          <code>VITE_TMDB_API_KEY</code> ekle. Şimdilik elle ekleyebilirsin.
        </div>
      )}

      {error && <p className="mt-3 text-red-400">{error}</p>}

      {results && (
        <SearchResults
          results={results}
          isInList={(id) => list.some((i) => i.id === id)}
          onAdd={addItem}
          onClose={() => setResults(null)}
        />
      )}

      <div className="mt-3">
        {hasApiKey && (
          <button onClick={() => setShowManual(!showManual)} className="text-sm text-slate-400 hover:text-white">
            {showManual ? '− Elle eklemeyi gizle' : '+ Bulamadın mı? Elle ekle'}
          </button>
        )}
        {showManual && (
          <div className="mt-2">
            <ManualAddForm onAdd={addItem} />
          </div>
        )}
      </div>

      {/* Sekmeler */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <nav className="flex">
          {STATUSES.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveTab(s.key)}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition ${
                activeTab === s.key
                  ? 'border-amber-400 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {s.label} <span className="ml-1 text-xs text-slate-500">{counts[s.key]}</span>
            </button>
          ))}
        </nav>
        <div className="mb-2 flex gap-1">
          {['Tümü', 'Film', 'Dizi'].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`rounded-full px-3 py-1 text-xs ${
                typeFilter === t ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Liste */}
      <main className="mt-4 grid gap-3 md:grid-cols-2">
        {visibleItems.length === 0 ? (
          <p className="col-span-full py-12 text-center text-slate-500">
            Bu listede henüz bir şey yok. Yukarıdan arayıp ekleyebilirsin.
          </p>
        ) : (
          visibleItems.map((item) => (
            <MediaCard key={item.id} item={item} onUpdate={updateItem} onRemove={removeItem} />
          ))
        )}
      </main>

      <footer className="mt-12 text-center text-xs text-slate-600">
        Film verileri <a href="https://www.themoviedb.org" className="underline">TMDB</a> tarafından sağlanmaktadır.
        Bu ürün TMDB API'sini kullanır ancak TMDB tarafından onaylanmamıştır.
      </footer>
    </div>
  )
}
