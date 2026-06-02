import { Film, ListChecks, Save, Star, User } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext.js'
import { useWatchlist } from '../hooks/useWatchlist.js'

function Profile() {
  const { currentUser, updateDisplayName } = useAuth()
  const { items } = useWatchlist()
  const [name, setName] = useState(currentUser.displayName || '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const ratedItems = items.filter((item) => item.rating > 0)
  const average =
    ratedItems.length === 0
      ? '0.0'
      : (
          ratedItems.reduce((total, item) => total + Number(item.rating), 0) /
          ratedItems.length
        ).toFixed(1)
  const watchedCount = items.filter((item) => item.status === 'Watched').length

  const handleNameUpdate = async (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    setMessage('')
    setError('')

    if (!trimmedName) {
      setError('Name cannot be empty.')
      return
    }

    setSaving(true)
    try {
      await updateDisplayName(trimmedName)
      setMessage('Name updated successfully.')
    } catch (profileError) {
      setError(profileError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="page">
      <section className="profile-header">
        <div className="avatar">
          <User size={34} />
        </div>
        <div>
          <p className="eyebrow">Profile</p>
          <h1>{currentUser.displayName || 'CineLog user'}</h1>
          <p className="muted">{currentUser.email}</p>
        </div>
      </section>

      <section className="entry-panel profile-edit-panel">
        <div>
          <p className="eyebrow">Account</p>
          <h2>Edit display name</h2>
        </div>
        {message && <p className="success">{message}</p>}
        {error && <p className="alert">{error}</p>}
        <form className="profile-name-form" onSubmit={handleNameUpdate}>
          <label>
            Display name
            <input
              value={name}
              type="text"
              autoComplete="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
            />
          </label>
          <button className="button primary" type="submit" disabled={saving}>
            <Save size={17} />
            {saving ? 'Saving...' : 'Save name'}
          </button>
        </form>
      </section>

      <section className="stats-grid">
        <article>
          <Film size={24} />
          <span>{items.length}</span>
          <p>Total entries</p>
        </article>
        <article>
          <Star size={24} />
          <span>{average}</span>
          <p>Average rating</p>
        </article>
        <article>
          <ListChecks size={24} />
          <span>{watchedCount}</span>
          <p>Watched</p>
        </article>
      </section>

      {items.length === 0 && (
        <section className="empty-state rich-empty profile-empty">
          <Film size={28} />
          <h2>Your profile will fill in as you log movies</h2>
          <p>Save a few titles to unlock more useful totals and taste signals.</p>
        </section>
      )}
    </main>
  )
}

export default Profile
