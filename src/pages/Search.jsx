import { Search as SearchIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard.jsx'
import { searchMovies } from '../services/omdbService.js'

function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(activeQuery)
  const [movies, setMovies] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let ignore = false

    const runSearch = async () => {
      if (!activeQuery.trim()) {
        setMovies([])
        return
      }

      setLoading(true)
      setError('')
      try {
        const data = await searchMovies(activeQuery.trim())
        if (!ignore) {
          setMovies((data.Search || []).filter((movie) => movie.Poster !== 'N/A'))
        }
      } catch (searchError) {
        if (!ignore) {
          setError(searchError.message)
          setMovies([])
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    runSearch()
    return () => {
      ignore = true
    }
  }, [activeQuery])

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedQuery = query.trim()

    if (trimmedQuery) {
      setSearchParams({ q: trimmedQuery })
    }
  }

  return (
    <main className="page">
      <section className="search-header">
        <div>
          <p className="eyebrow">Movie search</p>
          <h1>Search OMDb titles when you are ready.</h1>
          <p className="muted">
            Enter a title and press Search. CineLog will not load results until you ask.
          </p>
        </div>
        <form className="search-box search-page-box" onSubmit={handleSubmit}>
          <SearchIcon size={20} />
          <input
            value={query}
            placeholder="Search OMDb titles"
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="button primary" type="submit">
            Search
          </button>
        </form>
      </section>

      {error && <p className="alert">{error}</p>}
      {loading && (
        <section className="movie-grid" aria-label="Loading search results">
          {Array.from({ length: 8 }).map((_, index) => (
            <div className="movie-card skeleton-card" key={index}>
              <div className="skeleton poster-link"></div>
              <div className="movie-card-body">
                <div className="skeleton skeleton-line short"></div>
                <div className="skeleton skeleton-line"></div>
                <div className="skeleton skeleton-line tiny"></div>
              </div>
            </div>
          ))}
        </section>
      )}
      {!activeQuery && !loading && (
        <div className="empty-state rich-empty">
          <SearchIcon size={28} />
          <h2>Start with a title</h2>
          <p>Search for a movie, series, or episode to see OMDb results here.</p>
        </div>
      )}
      {activeQuery && !loading && !error && movies.length === 0 && (
        <div className="empty-state rich-empty">
          <SearchIcon size={28} />
          <h2>No results found</h2>
          <p>Try a different title or check the spelling.</p>
        </div>
      )}

      {!loading && (
        <section className="movie-grid" aria-label="Search results">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </section>
      )}
    </main>
  )
}

export default Search
