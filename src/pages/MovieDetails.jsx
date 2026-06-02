import { BookmarkPlus, Calendar, Clock, Film, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReviewForm from '../components/ReviewForm.jsx'
import { isAllowedUser, useAuth } from '../context/AuthContext.js'
import { useWatchlist } from '../hooks/useWatchlist.js'
import { getMovieById } from '../services/omdbService.js'

function MovieDetails() {
  const { imdbID } = useParams()
  const { currentUser } = useAuth()
  const { itemByImdbId, saveItem } = useWatchlist()
  const [movie, setMovie] = useState(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)
  const [failedPosterId, setFailedPosterId] = useState('')

  useEffect(() => {
    let ignore = false

    getMovieById(imdbID)
      .then((data) => {
        if (!ignore) setMovie(data)
      })
      .catch((movieError) => {
        if (!ignore) setError(movieError.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [imdbID])

  const handleSave = async (details) => {
    await saveItem(movie, details)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  if (loading) {
    return (
      <main className="page detail-page">
        <section className="movie-detail">
          <div className="detail-poster skeleton"></div>
          <div className="detail-copy skeleton-detail">
            <div className="skeleton skeleton-line short"></div>
            <div className="skeleton skeleton-title"></div>
            <div className="skeleton skeleton-line"></div>
            <div className="skeleton skeleton-paragraph"></div>
            <div className="skeleton skeleton-paragraph"></div>
          </div>
        </section>
      </main>
    )
  }

  if (error) {
    return (
      <main className="page">
        <p className="alert">{error}</p>
      </main>
    )
  }

  const existingEntry = itemByImdbId[movie.imdbID]
  const canSaveMovie = isAllowedUser(currentUser)
  const hasPoster = movie.Poster && movie.Poster !== 'N/A' && failedPosterId !== movie.imdbID

  return (
    <main className="page detail-page">
      <section className="movie-detail">
        {hasPoster ? (
          <img
            className="detail-poster"
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            onError={() => setFailedPosterId(movie.imdbID)}
          />
        ) : (
          <div className="detail-poster poster-placeholder detail-placeholder">
            <Film size={42} />
            <span>Poster unavailable</span>
          </div>
        )}
        <div className="detail-copy">
          <p className="eyebrow">{movie.Genre}</p>
          <h1>{movie.Title}</h1>
          <div className="meta-row">
            <span>
              <Calendar size={16} />
              {movie.Year}
            </span>
            <span>
              <Clock size={16} />
              {movie.Runtime}
            </span>
            <span>
              <Star size={16} />
              {movie.imdbRating}/10 IMDb
            </span>
          </div>
          <p className="plot">{movie.Plot}</p>
          <dl className="facts">
            <div>
              <dt>Director</dt>
              <dd>{movie.Director}</dd>
            </div>
            <div>
              <dt>Cast</dt>
              <dd>{movie.Actors}</dd>
            </div>
            <div>
              <dt>Awards</dt>
              <dd>{movie.Awards}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="entry-panel">
        <div>
          <p className="eyebrow">Personal log</p>
          <h2>{existingEntry ? 'Update your entry' : 'Add to watchlist'}</h2>
        </div>
        {!currentUser ? (
          <p className="muted">
            <Link to="/login">Login</Link> to save ratings, reviews, and watch status.
          </p>
        ) : !canSaveMovie ? (
          <p className="alert">Please verify your email before accessing CineLog.</p>
        ) : (
          <>
            {saved && (
              <p className="success">
                <BookmarkPlus size={17} />
                Saved to your watchlist.
              </p>
            )}
            <ReviewForm
              initialValues={existingEntry}
              onSubmit={handleSave}
              submitLabel={existingEntry ? 'Update entry' : 'Add to watchlist'}
            />
          </>
        )}
      </section>
    </main>
  )
}

export default MovieDetails
