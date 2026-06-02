import {
  BookmarkCheck,
  Clapperboard,
  Compass,
  Film,
  ListChecks,
  Play,
  Search as SearchIcon,
  Sparkles,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.js'

const features = [
  {
    icon: SearchIcon,
    title: 'Search the OMDb library',
    copy: 'Find films and series by title, then open rich detail pages with cast, plot, runtime, ratings, and posters.',
  },
  {
    icon: BookmarkCheck,
    title: 'Build a living watchlist',
    copy: 'Save what you want to watch, what you are watching, and what you have finished without losing the context.',
  },
  {
    icon: Star,
    title: 'Rate and review',
    copy: 'Keep your own private take on every title with a rating, short review, and watch status.',
  },
]

const steps = [
  'Create your CineLog account or continue with Google.',
  'Search any movie from OMDb and open the detail page.',
  'Save it with a status, rating, and review.',
  'Return to your profile to see your viewing stats grow.',
]

const categories = ['Action', 'Drama', 'Sci-Fi', 'Comedy', 'Thriller', 'Animation']

function Home() {
  const navigate = useNavigate()
  const { isVerified } = useAuth()
  const [query, setQuery] = useState('')

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmedQuery = query.trim()

    if (trimmedQuery) {
      navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`)
    }
  }

  return (
    <main className="home-page">
      <section className="landing-hero">
        <div className="hero-copy">
          <p className="eyebrow">Personal cinema tracker</p>
          <h1>CineLog turns movie nights into a library you actually remember.</h1>
          <p className="hero-subtitle">
            Search films, save them to your watchlist, rate what you watched, and
            keep thoughtful reviews in one polished place.
          </p>
          <form className="hero-search" onSubmit={handleSearch}>
            <SearchIcon size={20} />
            <input
              value={query}
              placeholder="Search a movie, series, or episode"
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="button primary" type="submit">
              Search
            </button>
          </form>
          <div className="hero-actions">
            <Link className="button primary" to={isVerified ? '/watchlist' : '/signup'}>
              <Play size={17} />
              {isVerified ? 'Open watchlist' : 'Start your log'}
            </Link>
            <Link className="button ghost" to="/search">
              <Compass size={17} />
              Explore search
            </Link>
          </div>
        </div>

        <div className="cinema-board" aria-hidden="true">
          <div className="screen-glow"></div>
          <div className="poster-stack">
            <div className="poster-card poster-one">
              <Film size={28} />
              <span>Tonight</span>
            </div>
            <div className="poster-card poster-two">
              <Star size={26} />
              <span>9.2</span>
            </div>
            <div className="poster-card poster-three">
              <ListChecks size={26} />
              <span>Watched</span>
            </div>
          </div>
          <div className="ticket-strip">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </section>

      <section className="landing-section">
        <div className="section-heading">
          <p className="eyebrow">Features</p>
          <h2>Everything your movie habit needs, without the clutter.</h2>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, copy }) => (
            <article key={title}>
              <Icon size={26} />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section split-section">
        <div className="section-heading">
          <p className="eyebrow">How it works</p>
          <h2>From search result to personal film journal in minutes.</h2>
        </div>
        <ol className="steps-list">
          {steps.map((step, index) => (
            <li key={step}>
              <span>{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="landing-section">
        <div className="section-heading">
          <p className="eyebrow">Popular categories</p>
          <h2>Jump into the genres people keep returning to.</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => navigate(`/search?q=${encodeURIComponent(category)}`)}
            >
              <Clapperboard size={18} />
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="landing-section benefits-section">
        <div>
          <p className="eyebrow">Watchlist benefits</p>
          <h2>Know what is next, what was worth it, and what deserves a rewatch.</h2>
        </div>
        <div className="benefit-list">
          <p>Separate planning from watching with clear statuses.</p>
          <p>Capture quick reactions before they fade.</p>
          <p>Filter your saved titles by progress and mood.</p>
          <p>Build a profile that reflects your actual taste.</p>
        </div>
      </section>

      <section className="final-cta">
        <Sparkles size={28} />
        <h2>Ready to give your watch history a proper home?</h2>
        <p>
          Start with one search. CineLog will keep the rest organized while your
          taste keeps changing.
        </p>
        <Link className="button primary" to={isVerified ? '/watchlist' : '/signup'}>
          {isVerified ? 'View your watchlist' : 'Create your account'}
        </Link>
      </section>
    </main>
  )
}

export default Home
