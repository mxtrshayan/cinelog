import { CheckCircle2, Clapperboard, Mail, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { isAllowedUser, useAuth } from '../context/AuthContext.js'

function VerifyEmail() {
  const {
    currentUser,
    logout,
    reloadCurrentUser,
    resendCurrentUserVerificationEmail,
  } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [message, setMessage] = useState(
    location.state?.message ||
      'Verification email sent. Please check your inbox and verify your email before logging in.',
  )
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)
  const [resending, setResending] = useState(false)

  const handleCheckVerification = async () => {
    setChecking(true)
    setError('')
    setMessage('')

    try {
      const reloadedUser = await reloadCurrentUser()
      if (isAllowedUser(reloadedUser)) {
        navigate('/', { replace: true })
        return
      }
      setError('Email is not verified yet. Please check your inbox or spam folder.')
    } catch (verificationError) {
      setError(verificationError.message)
    } finally {
      setChecking(false)
    }
  }

  const handleResend = async () => {
    setResending(true)
    setError('')
    setMessage('')

    try {
      await resendCurrentUserVerificationEmail()
      setMessage('Verification email sent again. Please check your inbox and spam folder.')
    } catch (resendError) {
      setError(resendError.message)
    } finally {
      setResending(false)
    }
  }

  const handleBackToLogin = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="auth-page">
      <section className="auth-panel verification-panel">
        <div className="auth-brand">
          <Clapperboard size={30} />
          <div>
            <p className="eyebrow">Verify your email</p>
            <h1>Check your inbox</h1>
          </div>
        </div>

        {message && <p className="success">{message}</p>}
        {error && <p className="alert">{error}</p>}

        <div className="verification-copy">
          <Mail size={30} />
          <p>
            Firebase sends a verification link, not a numeric code. Open the link sent
            to <strong>{currentUser?.email || 'your email'}</strong>, then come back
            and click the button below.
          </p>
          <p className="muted">
            If you do not see it, check your spam or junk folder. Localhost testing is
            fine as long as your Firebase project has Email/Password enabled.
          </p>
        </div>

        <div className="verification-actions">
          <button
            className="button primary full"
            type="button"
            onClick={handleCheckVerification}
            disabled={checking || !currentUser}
          >
            <CheckCircle2 size={17} />
            {checking ? 'Checking...' : 'I have verified my email'}
          </button>
          <button
            className="button ghost full"
            type="button"
            onClick={handleResend}
            disabled={resending || !currentUser}
          >
            <RefreshCw size={17} />
            {resending ? 'Sending...' : 'Resend Verification Email'}
          </button>
          <button className="button ghost full" type="button" onClick={handleBackToLogin}>
            Back to login
          </button>
        </div>

        {!currentUser && (
          <p className="auth-switch">
            Need an account? <Link to="/signup">Sign up again</Link>
          </p>
        )}
      </section>
    </main>
  )
}

export default VerifyEmail
