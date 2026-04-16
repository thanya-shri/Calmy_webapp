// src/components/Navbar.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { currentUser, logout } = useAuth()
  const navigate   = useNavigate()
  const location   = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled,   setScrolled]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close drawer on route change
  useEffect(() => { setDrawerOpen(false) }, [location])

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <Link className="nav-logo" to="/">
          <span className="logo-bear">🐻</span>
          <span className="logo-text">Calmy</span>
        </Link>

        <ul className="nav-links inner-nav-links">
          <li><Link to="/"        className="nav-link">Home</Link></li>
          <li className="has-dropdown">
            <span className="nav-link dropdown-toggle">
              Features <span className="chevron">▾</span>
            </span>
            <ul className="dropdown-menu">
              <li><Link to="/mood">😊 Mood Check-in</Link></li>
              <li><Link to="/journal">📓 Journal</Link></li>
              <li><Link to="/quote">✨ Quotes &amp; Activity</Link></li>
              <li><Link to="/suggestions">🌿 Fun Suggestions</Link></li>
             <li><Link to="/weekly">📊 Monthly Summary</Link></li>
             <li><Link to="/habits">🌱 Habit Tracker</Link></li>
            </ul>
          </li>
          <li><Link to="/support" className="nav-link">Support</Link></li>

          {currentUser ? (
            <li>
              <button
                className="nav-btn-filled"
                onClick={handleLogout}
                style={{ cursor: 'pointer', border: 'none' }}
              >
                Logout
              </button>
            </li>
          ) : (
            <>
              <li><Link to="/login"    className="nav-btn-filled">Login</Link></li>
              <li><Link to="/register" className="nav-link">Register</Link></li>
            </>
          )}
        </ul>

        <button
          className={`hamburger ${drawerOpen ? 'open' : ''}`}
          onClick={() => setDrawerOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${drawerOpen ? 'drawer-open' : ''}`}>
        <button className="drawer-close" onClick={() => setDrawerOpen(false)}>✕</button>
        <div className="drawer-logo">🐻 Calmy</div>
        <ul className="drawer-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/mood">😊 Mood Check-in</Link></li>
          <li><Link to="/journal">📓 Journal</Link></li>
          <li><Link to="/quote">✨ Quotes &amp; Activity</Link></li>
          <li><Link to="/suggestions">🌿 Fun Suggestions</Link></li>
          <li><Link to="/weekly">📊 Monthly Summary</Link></li>
          <li><Link to="/habits">🌱 Habit Tracker</Link></li>
          <li><Link to="/support">Support</Link></li>
          <li className="drawer-divider" />
          {currentUser ? (
            <li>
              <button
                className="drawer-login"
                onClick={handleLogout}
                style={{ cursor: 'pointer', border: 'none', width: '100%' }}
              >
                Logout
              </button>
            </li>
          ) : (
            <li><Link to="/login" className="drawer-login">Login</Link></li>
          )}
        </ul>
      </div>
      <div
        className={`drawer-overlay ${drawerOpen ? 'overlay-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />
    </>
  )
}
