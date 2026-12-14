const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
export const IMAGE_URL = 'https://image.tmdb.org/t/p/w342'

export const hasApiKey = Boolean(API_KEY)

// Film ve dizileri birlikte arar (multi search)
export async function searchMedia(query) {
  const url = `${BASE_URL}/search/multi?api_key=${API_KEY}&language=tr-TR&query=${encodeURIComponent(query)}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(res.status === 401 ? 'API anahtarı geçersiz.' : 'Arama sırasında bir hata oluştu.')
  }
  const data = await res.json()

  // Kişileri (oyuncuları) at, sadece film ve dizileri tut
  return data.results
    .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
    .map((item) => ({
      id: `${item.media_type}-${item.id}`,
      title: item.title || item.name,
      type: item.media_type === 'movie' ? 'Film' : 'Dizi',
      year: (item.release_date || item.first_air_date || '').slice(0, 4),
      poster: item.poster_path ? IMAGE_URL + item.poster_path : null,
      overview: item.overview,
      tmdbRating: item.vote_average ? item.vote_average.toFixed(1) : null,
    }))
}
