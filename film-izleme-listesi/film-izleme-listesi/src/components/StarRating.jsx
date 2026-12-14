export default function StarRating({ value, onChange }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          onClick={() => onChange(n === value ? 0 : n)}
          className={`text-lg transition ${n <= value ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'}`}
          title={`${n} yıldız`}
        >
          ★
        </button>
      ))}
    </div>
  )
}
