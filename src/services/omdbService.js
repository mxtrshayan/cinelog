const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const API_URL = 'https://www.omdbapi.com/'

async function requestOmdb(params) {
  if (!API_KEY) {
    throw new Error('Missing VITE_OMDB_API_KEY in your .env file.')
  }

  const searchParams = new URLSearchParams({ apikey: API_KEY, ...params })
  const response = await fetch(`${API_URL}?${searchParams}`)
  const data = await response.json()

  if (data.Response === 'False') {
    throw new Error(data.Error || 'OMDb request failed.')
  }

  return data
}

export function searchMovies(query, page = 1) {
  return requestOmdb({ s: query, page: String(page) })
}

export function getMovieById(imdbID) {
  return requestOmdb({ i: imdbID, plot: 'full' })
}
