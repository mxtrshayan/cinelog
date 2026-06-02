import { Calendar, Film, Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const [posterFailed, setPosterFailed] = useState(false)
  const hasPoster = movie.Poster && movie.Poster !== 'N/A' && !posterFailed

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} className="poster-link">
        {hasPoster ? (
          <img
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            loading="lazy"
            onError={() => setPosterFailed(true)}
          />
        ) : (
          <div className="poster-placeholder">
            <Film size={34} />
            <span>Poster unavailable</span>
          </div>
        )}
      </Link>
      <div className="movie-card-body">
        <p className="eyebrow">{movie.Type}</p>
        <h3>{movie.Title}</h3>
        <div className="meta-row">
          <span>
            <Calendar size={15} />
            {movie.Year}
          </span>
          {movie.imdbRating && movie.imdbRating !== 'N/A' && (
            <span>
              <Star size={15} />
              {movie.imdbRating}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default MovieCard
