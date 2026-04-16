// src/pages/Reminders.jsx
import { useState, useEffect }                   from 'react'
import { useAuth }                                from '../context/AuthContext'
import { saveReminder, getReminders, deleteReminder } from '../firebase/firestore'

export default function Reminders() {
  const { currentUser }           = useAuth()
  const [text,      setText]      = useState('')
  const [time,      setTime]      = useState('')
  const [reminders, setReminders] = useState([])
  const [saved,     setSaved]     = useState(false)
  const [loading,   setLoading]   = useState(false)

  useEffect(() => {
    getReminders(currentUser.uid).then(setReminders)
  }, [currentUser])

  async function handleSave() {
    if (!text.trim() || !time) return
    setLoading(true)
    await saveReminder(currentUser.uid, text.trim(), time)
    setText('')
    setTime('')
    setSaved(true)
    const updated = await getReminders(currentUser.uid)
    setReminders(updated)
    setLoading(false)
    setTimeout(() => setSaved(false), 2000)
  }

  async function handleDelete(id) {
    await deleteReminder(id)
    setReminders(prev => prev.filter(r => r.id !== id))
  }

  return (
    <div className="inner-body">
      <div className="inner-page">
        <div className="page-card" style={{ maxWidth: '480px' }}>
          <div className="page-card-bear">🔔</div>
          <h2 className="page-title">Reminders</h2>
          <p className="page-subtitle">Set gentle reminders for your wellness habits.</p>

          <div className="form-group">
            <label className="form-label">Reminder message</label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Drink water 💧"
              value={text}
              onChange={e => setText(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Time</label>
            <input
              className="form-input"
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
            />
          </div>

          <button className="card-btn" onClick={handleSave} disabled={loading}>
            {saved ? '✅ Saved!' : loading ? 'Saving...' : 'Add Reminder ✦'}
          </button>

          {reminders.length > 0 && (
            <div style={{ marginTop: '24px' }}>
              <p style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase',
                letterSpacing: '1px', color: 'var(--pine)', opacity: 0.7,
                marginBottom: '12px', textAlign: 'left' }}>
                Your reminders
              </p>
              {reminders.map(r => (
                <div key={r.id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  background: 'rgba(255,255,255,0.55)', borderRadius: '12px',
                  padding: '12px 16px', marginBottom: '8px',
                  border: '1.5px solid rgba(255,255,255,0.7)'
                }}>
                  <div style={{ textAlign: 'left' }}>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--pine)' }}>
                      {r.text}
                    </p>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      🕐 {r.time}
                    </p>
                  </div>
                  <button onClick={() => handleDelete(r.id)} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: '16px', color: 'var(--text-muted)'
                  }}>🗑</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
