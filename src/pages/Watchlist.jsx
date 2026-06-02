import { useState } from 'react'
import ReviewForm from '../components/ReviewForm.jsx'
import WatchlistItem from '../components/WatchlistItem.jsx'
import { useWatchlist } from '../hooks/useWatchlist.js'

function Watchlist() {
  const { error, items, loading, removeItem, saveItem } = useWatchlist()
  const [editing, setEditing] = useState(null)
  const [filter, setFilter] = useState('All')

  const statuses = ['All', ...new Set(items.map((item) => item.status))]
  const visibleItems =
    filter === 'All' ? items : items.filter((item) => item.status === filter)

  const handleUpdate = async (details) => {
    await saveItem(
      {
        imdbID: editing.imdbID,
        Title: editing.title,
        Year: editing.year,
        Poster: editing.poster,
        Type: editing.type,
      },
      details,
    )
    setEditing(null)
  }

  return (
    <main className="page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Your library</p>
          <h1>Watchlist</h1>
        </div>
        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </section>

      {error && <p className="alert">{error}</p>}
      {loading && (
        <section className="watchlist-list">
          {Array.from({ length: 3 }).map((_, index) => (
            <div className="watchlist-item skeleton-watchlist" key={index}>
              <div className="skeleton"></div>
              <div className="watchlist-content">
                <div className="skeleton skeleton-line short"></div>
                <div className="skeleton skeleton-line"></div>
                <div className="skeleton skeleton-line tiny"></div>
              </div>
            </div>
          ))}
        </section>
      )}
      {!loading && items.length === 0 && (
        <div className="empty-state rich-empty">
          <h2>Your watchlist is ready</h2>
          <p>Search for a movie and save it with a status, rating, and review.</p>
        </div>
      )}

      {editing && (
        <section className="entry-panel">
          <div className="panel-title-row">
            <div>
              <p className="eyebrow">Editing</p>
              <h2>{editing.title}</h2>
            </div>
            <button className="button ghost" type="button" onClick={() => setEditing(null)}>
              Cancel
            </button>
          </div>
          <ReviewForm
            initialValues={editing}
            onSubmit={handleUpdate}
            submitLabel="Save changes"
          />
        </section>
      )}

      {!loading && (
        <section className="watchlist-list">
          {visibleItems.map((item) => (
            <WatchlistItem
              key={item.id}
              item={item}
              onEdit={setEditing}
              onRemove={removeItem}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default Watchlist
