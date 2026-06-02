import { Clapperboard, Eye, EyeOff, Mail, Shield } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.js'

function Login() {
  const { login, loginWithGoogle, resendVerificationEmail } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState(location.state?.message || '')
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showResendOption, setShowResendOption] = useState(false)
  const [fieldsUnlocked, setFieldsUnlocked] = useState(false)

  const unlockFields = () => setFieldsUnlocked(true)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setShowResendOption(false)
    setLoading(true)
    try {
      await login(email, password)
      navigate('/')
    } catch (loginError) {
      setError(loginError.message)
      setShowResendOption(loginError.message.includes('verify your email'))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    setMessage('')
    setShowResendOption(false)
    try {
      await loginWithGoogle()
      navigate('/')
    } catch (googleError) {
      setError(googleError.message)
    }
  }

  const handleResendVerification = async () => {
    setError('')
    setMessage('')
    setResending(true)
    try {
      await resendVerificationEmail(email, password)
      setMessage('Verification email sent. Please check your inbox or spam folder.')
      setShowResendOption(false)
    } catch (verificationError) {
      setError(verificationError.message)
    } finally {
      setResending(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-brand">
          <Clapperboard size={30} />
          <div>
            <p className="eyebrow">CineLog</p>
            <h1>Welcome back</h1>
          </div>
        </div>
        <form className="auth-form" onSubmit={handleSubmit} autoComplete="off">
          {message && <p className="success">{message}</p>}
          {error && <p className="alert">{error}</p>}
          <label>
            Email
            <input
              value={email}
              type="email"
              name="email"
              autoComplete="email"
              autoCapitalize="none"
              readOnly={!fieldsUnlocked}
              onFocus={unlockFields}
              onPointerDown={unlockFields}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                value={password}
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                readOnly={!fieldsUnlocked}
                onFocus={unlockFields}
                onPointerDown={unlockFields}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          <button className="button primary full" type="submit" disabled={loading}>
            <Mail size={17} />
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
        {showResendOption && (
          <div className="resend-card">
            <p className="muted">
              Need a new verification email? We will sign in briefly to send the
              Firebase verification link, then sign you out again.
            </p>
            <button
              className="button ghost full"
              type="button"
              onClick={handleResendVerification}
              disabled={resending || !email || !password}
            >
              <Mail size={17} />
              {resending ? 'Sending...' : 'Need a new verification email?'}
            </button>
          </div>
        )}
        <button className="button ghost full" type="button" onClick={handleGoogle}>
          <Shield size={17} />
          Continue with Google
        </button>
        <p className="auth-switch">
          New to CineLog? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  )
}

export default Login
