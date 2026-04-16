// src/pages/Mood.jsx
import { useState, useEffect } from 'react'
import { useAuth }             from '../context/AuthContext'
import { saveMood, getMoods }  from '../firebase/firestore'

const MOODS = [
  { emoji: '😊', label: 'Happy',    bear: '🐻😊' },
  { emoji: '😑', label: 'Neutral',  bear: '🐻😐' },
  { emoji: '😔', label: 'Sad',      bear: '🐻😔' },
  { emoji: '😵‍💫', label: 'Stressed', bear: '🐻😮‍💨' },
  { emoji: '😠', label: 'Angry',    bear: '🐻🔥' },
]

export default function Mood() {
  const { currentUser }           = useAuth()
  const [selected, setSelected]   = useState(null)
  const [saved,    setSaved]       = useState(false)
  const [history,  setHistory]     = useState([])
  const [loading,  setLoading]     = useState(false)

  useEffect(() => {
    getMoods(currentUser.uid).then(setHistory)
  }, [currentUser])

  async function handleSave() {
    if (!selected) return
    setLoading(true)
    await saveMood(currentUser.uid, selected)
    setSaved(true)
    const updated = await getMoods(currentUser.uid)
    setHistory(updated)
    setLoading(false)
    setTimeout(() => setSaved(false), 2000)
  }

  const activeMood = MOODS.find(m => m.label === selected)

  return (
    <div className="inner-body">
      <div className="inner-page">
        <div className="page-card">
          <div className="page-card-bear">
            {activeMood ? activeMood.bear : '🐻'}
          </div>
          <h2 className="page-title">Mood Check-in</h2>
          <p className="page-subtitle">How are you feeling right now?</p>

          <div className="mood-options">
            {MOODS.map(m => (
              <button
                key={m.label}
                className={`mood-btn ${selected === m.label ? 'active' : ''}`}
                onClick={() => setSelected(m.label)}
              >
                <span className="mood-emoji">{m.emoji}</span>
                <span className="mood-label">{m.label}</span>
              </button>
            ))}
          </div>

          <button className="card-btn" onClick={handleSave} disabled={loading}>
            {saved ? '✅ Saved!' : loading ? 'Saving...' : 'Save Mood ✦'}
          </button>

          {/* Recent history */}
          {history.length > 0 && (
            <div style={{ marginTop: '20px', textAlign: 'left' }}>
              <p style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase',
                letterSpacing: '1px', color: 'var(--pine)', opacity: 0.7, marginBottom: '10px' }}>
                Recent check-ins
              </p>
              {history.slice(0, 5).map(entry => (
                <div key={entry.id} style={{ display: 'flex', justifyContent: 'space-between',
                  padding: '8px 12px', background: 'rgba(255,255,255,0.5)',
                  borderRadius: '8px', marginBottom: '6px', fontSize: '13px' }}>
                  <span>{MOODS.find(m => m.label === entry.mood)?.emoji} {entry.mood}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {entry.createdAt?.toDate?.()?.toLocaleDateString() ?? ''}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
