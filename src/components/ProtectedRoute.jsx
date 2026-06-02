import { Navigate } from 'react-router-dom'
import { isAllowedUser, useAuth } from '../context/AuthContext.js'

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth()
  if (isAllowedUser(currentUser)) {
    return children
  }

  return (
    <Navigate
      to={currentUser ? '/verify-email' : '/login'}
      state={
        currentUser
          ? { message: 'Please verify your email before accessing CineLog.' }
          : undefined
      }
      replace
    />
  )
}

export default ProtectedRoute
