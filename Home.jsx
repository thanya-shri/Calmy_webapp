// src/pages/Home.jsx
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const FEATURES = [
  { emoji: '😊', title: 'Mood Check-in',    desc: 'Log how you feel every day and track patterns over time.',       path: '/mood' },
  { emoji: '📓', title: 'Journal',          desc: 'Write freely in your private, secure daily journal.',           path: '/journal' },
  { emoji: '✨', title: 'Quotes & Activity',desc: 'Get mood-matched quotes and personalised activities.',          path: '/quote' },
  { emoji: '🌿', title: 'Fun Suggestions',  desc: 'Browse wellness tips across mental, physical, social & creative.',path: '/suggestions' },
  { emoji: '📊', title: 'Montly Summary',   desc: 'See your mood distribution across the months .',            path: '/weekly' },
  { emoji: '🌱', title: 'Habit Tracker',    desc: 'Track your daily habits and build positive routines.',          path: '/habits' },
]

export default function Home() {
  const { currentUser } = useAuth()

  return (
    <div className="home-body">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🐻 Your emotional wellness companion</div>
          <h1 className="hero-title">
            Feel more.<br />
            <em>Stress less.</em><br />
            Track everything.
          </h1>
          <p className="hero-subtitle">
            Calmy is a gentle, bear-themed emotional support tracker designed to help
            you understand your moods, reflect daily, and find your calm — one check-in at a time.
          </p>
          <div className="hero-cta">
            {currentUser ? (
              <Link to="/mood" className="btn-primary">Go to Dashboard 🐻</Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary">Start for Free 🐻</Link>
                <a href="#features" className="btn-ghost">See Features ↓</a>
              </>
            )}
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">6</span>
              <span className="stat-label">Features</span>
            </div>
            <span className="stat-divider">·</span>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Private</span>
            </div>
            <span className="stat-divider">·</span>
            <div className="stat-item">
              <span className="stat-number">Free</span>
              <span className="stat-label">Forever</span>
            </div>
          </div>
        </div>

        {/* Phone mockup */}
        <div className="hero-visual">
          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="mock-header">
                <span>🐻</span>
                <span className="mock-title">How are you feeling?</span>
              </div>
              <div className="mock-moods">
                {['😊','😌','😔','😤','😠'].map(e => (
                  <span key={e} className="mock-mood-btn">{e}</span>
                ))}
              </div>
              <div className="mock-quote">"Take it one step at a time." 🌿</div>
              <div className="mock-bars">
                {[{ label:'Sad', w:'75%'}, {label:'Calm', w:'55%'}].map(b => (
                  <div key={b.label} className="mock-bar-row">
                    <span>{b.label}</span>
                    <div className="mock-bar"><div style={{ width: b.w }} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="floating-badge badge-top">🌱 Habit Tracker</div>
            <div className="floating-badge badge-bottom">📓 Journal saved</div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" id="features">
        <div className="section-header">
          <span className="section-tag"> :) Everything you need</span>
          <h2 className="section-title">Your wellness toolkit</h2>
          <p className="section-subtitle">Six gentle features designed to support your emotional health every day.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map(f => (
            <Link key={f.path} to={currentUser ? f.path : '/register'} className="feature-card card-sage">
              <div className="feature-icon">{f.emoji}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section">
        <div className="about-inner">
          <div className="about-left">
            <div className="about-bear-wrap">
              <div className="about-bear-circle">
                <span className="big-bear">🐻</span>
              </div>
              <div className="about-pill pill1">🌿 Gentle</div>
              <div className="about-pill pill2">💛 Caring</div>
              <div className="about-pill pill3">🔐 Private</div>
            </div>
          </div>
          <div className="about-right">
            <h2 className="about-title">About Calmy</h2>
            <p className="about-text">
              Calmy was built with one belief: everyone deserves a safe, gentle space to
              check in with themselves. No judgment, no pressure — just you and your feelings.
            </p>
            <p className="about-text">
              Every feature is designed to be simple, warm, and actually useful for your
              day-to-day emotional wellbeing.
            </p>
            <div className="about-values">
              {[
                { icon:'🌿', title:'Gentle by design',  desc:'No streaks, no pressure. Just calm, consistent support.' },
                { icon:'🔐', title:'Your data is yours', desc:'Secured by Firebase. Only you can see your entries.' },
                { icon:'💛', title:'Built with care',    desc:'Every detail designed to feel warm, safe, and human.' },
              ].map(v => (
                <div key={v.title} className="value-item">
                  <div className="value-icon">{v.icon}</div>
                  <div>
                    <strong>{v.title}</strong>
                    <p>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-bear">🐻</div>
          <h2 className="cta-title">Ready to start feeling better?</h2>
          <p className="cta-sub">Join Calmy today — it's free, private, and always here for you.</p>
          <div className="cta-buttons">
            {currentUser ? (
              <Link to="/mood" className="btn-primary">Go to Mood Check-in 😊</Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary">Start for Free 🐻</Link>
                <Link to="/login"    className="btn-ghost-dark">Log In</Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link to="/" className="nav-logo">
              <span className="logo-bear">🐻</span>
              <span className="logo-text">Calmy</span>
            </Link>
            <p>Your gentle emotional wellness companion.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <span className="footer-col-title">Features</span>
              <Link to="/mood">Mood Check-in</Link>
              <Link to="/journal">Journal</Link>
              <Link to="/quote">Quotes</Link>
              <Link to="/suggestions">Suggestions</Link>
            </div>
            <div className="footer-col">
              <span className="footer-col-title">App</span>
              <Link to="/weekly">Weekly Summary</Link>
              <Link to="/reminders">Reminders</Link>
              <Link to="/support">Support</Link>
              {!currentUser && <Link to="/register">Get Started</Link>}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Calmy · Made with 🤎 for your wellbeing</p>
        </div>
      </footer>
    </div>
  )
}
