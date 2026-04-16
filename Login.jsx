// src/pages/Login.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/mood')
    } catch {
      setError('Incorrect email or password. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="auth-body">
      <div className="auth-container">
        {/* Left panel */}
        <div className="auth-left">
          <div className="auth-left-content">
            <div className="auth-bear">🐻</div>
            <h2 className="auth-quote-title">Welcome back.</h2>
            <p className="auth-quote-text">
              "Your feelings are valid. Every check-in matters."
            </p>
            <div className="auth-features-list">
              <div className="auth-feature-item">✨ Mood tracking</div>
              <div className="auth-feature-item">📓 Private journal</div>
              <div className="auth-feature-item">📊 Weekly insights</div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="auth-right">
          <div className="auth-form-card">
            <h2 className="auth-title">Log in</h2>
            <p className="auth-subtitle">Good to see you again 🌿</p>

            {error && (
              <div className="auth-error">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  className="form-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
              <button className="btn-auth" type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login ✦'}
              </button>
            </form>

            <p className="auth-switch">
              No account?{' '}
              <Link to="/register" className="auth-link">Register here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
