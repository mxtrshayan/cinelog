import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { isAllowedUser, useAuth } from './context/AuthContext.js'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import Profile from './pages/Profile.jsx'
import Search from './pages/Search.jsx'
import Signup from './pages/Signup.jsx'
import VerifyEmail from './pages/VerifyEmail.jsx'
import Watchlist from './pages/Watchlist.jsx'

function App() {
  const { currentUser, loading } = useAuth()

  if (loading) {
    return (
      <main className="loading-screen">
        <div className="loader"></div>
        <p>Loading CineLog</p>
      </main>
    )
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/movie/:imdbID" element={<MovieDetails />} />
        <Route
          path="/watchlist"
          element={
            <ProtectedRoute>
              <Watchlist />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route
        path="/login"
        element={
          isAllowedUser(currentUser) ? (
            <Navigate to="/" replace />
          ) : currentUser ? (
            <Navigate to="/verify-email" replace />
          ) : (
            <Login />
          )
        }
      />
      <Route
        path="/signup"
        element={
          isAllowedUser(currentUser) ? (
            <Navigate to="/" replace />
          ) : currentUser ? (
            <Navigate to="/verify-email" replace />
          ) : (
            <Signup />
          )
        }
      />
      <Route
        path="/verify-email"
        element={isAllowedUser(currentUser) ? <Navigate to="/" replace /> : <VerifyEmail />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
