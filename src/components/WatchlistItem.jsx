import { Edit3, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const posterFallback =
  'https://placehold.co/300x450/161b22/e6edf3?text=No+Poster'

function WatchlistItem({ item, onEdit, onRemove }) {
  return (
    <article className="watchlist-item">
      <Link to={`/movie/${item.imdbID}`}>
        <img
          src={item.poster && item.poster !== 'N/A' ? item.poster : posterFallback}
          alt={`${item.title} poster`}
        />
      </Link>
      <div className="watchlist-content">
        <p className="eyebrow">{item.status}</p>
        <h3>{item.title}</h3>
        <p className="muted">
          {item.year} {item.rating ? `- Your rating: ${item.rating}/10` : ''}
        </p>
        {item.review && <p className="review-text">{item.review}</p>}
        <div className="item-actions">
          <button className="button ghost" type="button" onClick={() => onEdit(item)}>
            <Edit3 size={16} />
            Edit
          </button>
          <button className="button danger" type="button" onClick={() => onRemove(item.id)}>
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      </div>
    </article>
  )
}

export default WatchlistItem
