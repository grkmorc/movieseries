import Poster from './Poster'
import { STATUSES } from '../constants'

export default function SearchResults({ results, isInList, onAdd, onClose }) {
  return (
    <section className="mt-6 rounded-xl bg-slate-900 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Arama sonuçları ({results.length})</h2>
        <button onClick={onClose} className="text-sm text-slate-400 hover:text-white">
          Kapat ✕
        </button>
      </div>

      {results.length === 0 ? (
        <p className="text-slate-400">Sonuç bulunamadı.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {results.map((item) => {
            const added = isInList(item.id)
            return (
              <div key={item.id} className="flex flex-col overflow-hidden rounded-lg bg-slate-800">
                <Poster src={item.poster} title={item.title} className="aspect-[2/3] w-full" />
                <div className="flex flex-1 flex-col p-3">
                  <h3 className="line-clamp-2 font-medium leading-tight">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.type} {item.year && `· ${item.year}`} {item.tmdbRating && `· ⭐ ${item.tmdbRating}`}
                  </p>
                  <div className="mt-auto pt-3">
                    {added ? (
                      <p className="text-center text-sm text-emerald-400">Listende ✓</p>
                    ) : (
                      <select
                        defaultValue=""
                        onChange={(e) => onAdd(item, e.target.value)}
                        className="w-full rounded bg-amber-500 px-2 py-1.5 text-sm font-semibold text-slate-950"
                      >
                        <option value="" disabled>+ Listeye ekle</option>
                        {STATUSES.map((s) => (
                          <option key={s.key} value={s.key}>{s.label}</option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
