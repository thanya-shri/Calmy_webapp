// src/pages/Journal.jsx
import { useState, useEffect }             from 'react'
import { useAuth }                          from '../context/AuthContext'
import { saveJournal, getJournals, deleteJournal } from '../firebase/firestore'

export default function Journal() {
  const { currentUser }         = useAuth()
  const [text,     setText]     = useState('')
  const [entries,  setEntries]  = useState([])
  const [saved,    setSaved]    = useState(false)
  const [loading,  setLoading]  = useState(false)

  useEffect(() => {
    getJournals(currentUser.uid).then(setEntries)
  }, [currentUser])

  async function handleSave() {
    if (!text.trim()) return
    setLoading(true)
    await saveJournal(currentUser.uid, text.trim())
    setText('')
    setSaved(true)
    const updated = await getJournals(currentUser.uid)
    setEntries(updated)
    setLoading(false)
    setTimeout(() => setSaved(false), 2000)
  }

  async function handleDelete(id) {
    await deleteJournal(id)
    setEntries(prev => prev.filter(e => e.id !== id))
  }

  return (
    <div className="inner-body">
      <div className="inner-page">
        <div className="page-card" style={{ maxWidth: '520px' }}>
          <div className="page-card-bear">📓</div>
          <h2 className="page-title">Daily Journal</h2>
          <p className="page-subtitle">Write freely — this is your private space.</p>

          <textarea
            className="journal-textarea"
            placeholder="How was your day? What's on your mind? ✍️"
            value={text}
            onChange={e => setText(e.target.value)}
            rows={5}
          />

          <button className="card-btn" onClick={handleSave} disabled={loading}>
            {saved ? '✅ Saved!' : loading ? 'Saving...' : 'Save Entry ✦'}
          </button>

          {/* Past entries */}
          {entries.length > 0 && (
            <div style={{ marginTop: '24px' }}>
              <p style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase',
                letterSpacing: '1px', color: 'var(--pine)', opacity: 0.7, marginBottom: '12px',
                textAlign: 'left' }}>
                Past entries
              </p>
              {entries.map(entry => (
                <div key={entry.id} style={{
                  background: 'rgba(255,255,255,0.55)', borderRadius: '12px',
                  padding: '14px 16px', marginBottom: '10px', textAlign: 'left',
                  border: '1px solid rgba(255,255,255,0.7)'
                }}>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    {entry.createdAt?.toDate?.()?.toLocaleDateString('en-GB', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    }) ?? ''}
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--pine)', lineHeight: '1.6' }}>
                    {entry.text}
                  </p>
                  <button
                    onClick={() => handleDelete(entry.id)}
                    style={{ marginTop: '8px', fontSize: '12px', color: 'var(--text-muted)',
                      background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    🗑 Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
