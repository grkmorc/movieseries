export default function Poster({ src, title, className = '' }) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-slate-800 text-4xl ${className}`}>
        🎬
      </div>
    )
  }
  return <img src={src} alt={title} loading="lazy" className={`object-cover ${className}`} />
}
