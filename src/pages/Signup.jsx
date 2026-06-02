import { Clapperboard, Eye, EyeOff, Mail, Shield } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.js'

function Signup() {
  const { loginWithGoogle, signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signup(form)
      navigate('/verify-email', {
        state: {
          message:
            'Verification email sent. Please check your inbox and verify your email before logging in.',
        },
      })
    } catch (signupError) {
      setError(signupError.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    try {
      await loginWithGoogle()
      navigate('/')
    } catch (googleError) {
      setError(googleError.message)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-brand">
          <Clapperboard size={30} />
          <div>
            <p className="eyebrow">Start tracking</p>
            <h1>Create account</h1>
          </div>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <p className="alert">{error}</p>}
          <label>
            Name
            <input name="name" value={form.name} onChange={updateField} required />
          </label>
          <label>
            Email
            <input
              name="email"
              value={form.email}
              type="email"
              autoComplete="email"
              onChange={updateField}
              required
            />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                name="password"
                value={form.password}
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                minLength="6"
                onChange={updateField}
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
            {loading ? 'Creating...' : 'Sign up'}
          </button>
        </form>
        <button className="button ghost full" type="button" onClick={handleGoogle}>
          <Shield size={17} />
          Continue with Google
        </button>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  )
}

export default Signup
