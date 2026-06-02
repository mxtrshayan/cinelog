import {
  Clapperboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  User,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.js'
import { useTheme } from '../context/ThemeContext.js'

function Navbar() {
  const { currentUser, isVerified, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [failedAvatarUrl, setFailedAvatarUrl] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    setMenuOpen(false)
    navigate('/login')
  }

  const userLabel = currentUser?.displayName || currentUser?.email
  const fallbackInitial = userLabel?.trim().charAt(0).toUpperCase()
  const shouldShowPhoto =
    currentUser?.photoURL && currentUser.photoURL !== failedAvatarUrl

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span className="brand-mark">
          <Clapperboard size={22} />
        </span>
        <span>CineLog</span>
      </Link>

      <button
        className="icon-button menu-toggle"
        type="button"
        onClick={() => setMenuOpen((current) => !current)}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav
        className={`nav-links ${menuOpen ? 'is-open' : ''}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Home
        </NavLink>
        <NavLink to="/search" onClick={() => setMenuOpen(false)}>
          <Search size={18} />
          Search
        </NavLink>
        {isVerified && (
          <NavLink to="/watchlist" onClick={() => setMenuOpen(false)}>
            Watchlist
          </NavLink>
        )}
        {isVerified && (
          <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
            <User size={18} />
            Profile
          </NavLink>
        )}
      </nav>

      <div className="header-actions">
        {currentUser && (
          <div className="user-chip" title={userLabel}>
            {shouldShowPhoto ? (
              <img
                src={currentUser.photoURL}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setFailedAvatarUrl(currentUser.photoURL)}
              />
            ) : (
              <span className="user-avatar">
                {fallbackInitial || <User size={17} />}
              </span>
            )}
            <span>Welcome, {userLabel}</span>
          </div>
        )}
        <button
          className="icon-button"
          type="button"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        {currentUser ? (
          <button className="button ghost" type="button" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        ) : (
          <Link className="button primary" to="/login">
            Login
          </Link>
        )}
      </div>
    </header>
  )
}

export default Navbar
