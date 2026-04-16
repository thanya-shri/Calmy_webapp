// src/pages/HabitTracker.jsx
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  addHabit, getHabits, deleteHabit, toggleHabitDay
} from '../firebase/firestore'

const PRESET_COLORS = [
  '#92f7af', '#3d5c45', '#7a5c3a', '#b8a48a',
  '#5c7a9e', '#818e77', '#7a9e5c', '#68b8a3',
  '#26dc26', '#657432', '#0f766e', '#499071',
]


function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getDateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

// ── Donut Chart ───────────────────────────────────────────────────────────────
function DonutChart({ habits, year, month }) {
  const daysInMonth = getDaysInMonth(year, month)
  const cx = 110, cy = 110, r = 80, stroke = 28
  const circumference = 2 * Math.PI * r

  const data = habits.map(h => {
    const completed = (h.completions || []).filter(d =>
      d.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)
    ).length
    const pct = daysInMonth > 0 ? completed / daysInMonth : 0
    return { ...h, completed, pct }
  })

  // Build donut segments — each habit gets a slice of the circle
  // Show individual habit completion as arc
  const SIZE = 220

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
        {data.map(h => {
          const dashLen = circumference * h.pct
          return (
            <div key={h.id} style={{ textAlign: 'center' }}>
              <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
                {/* Background circle */}
                <circle cx={cx} cy={cy} r={r} fill="none"
                  stroke="rgba(255,255,255,0.3)" strokeWidth={stroke} />
                {/* Progress arc */}
                <circle cx={cx} cy={cy} r={r} fill="none"
                  stroke={h.color} strokeWidth={stroke}
                  strokeDasharray={`${dashLen} ${circumference}`}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${cx} ${cy})`}
                  style={{ transition: 'stroke-dasharray 0.6s ease' }}
                />
                {/* Centre text */}
                <text x={cx} y={cy - 8} textAnchor="middle"
                  fontSize="26" fontWeight="700" fill={h.color} fontFamily="Arial">
                  {Math.round(h.pct * 100)}%
                </text>
                <text x={cx} y={cy + 14} textAnchor="middle"
                  fontSize="12" fill="#7a6e60" fontFamily="Arial">
                  {h.completed}/{getDaysInMonth(year, month)} days
                </text>
              </svg>
              {/* Habit label */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '6px', marginTop: '-8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%',
                  background: h.color }} />
                <span style={{ fontSize: '13px', fontWeight: '600',
                  color: 'var(--pine)', fontFamily: 'var(--font-body)' }}>
                  {h.name}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Overall summary donut */}
      {data.length > 1 && (() => {
        const totalPossible = data.length * daysInMonth
        const totalDone = data.reduce((s, h) => s + h.completed, 0)
        const overallPct = totalPossible > 0 ? totalDone / totalPossible : 0
        const dashLen = circumference * overallPct
        return (
          <div style={{ textAlign: 'center', marginTop: '8px' }}>
            <p style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '1px', color: 'var(--pine)', opacity: 0.6, marginBottom: '8px' }}>
              Overall this month
            </p>
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
              <circle cx={cx} cy={cy} r={r} fill="none"
                stroke="rgba(255,255,255,0.3)" strokeWidth={stroke} />
              {/* Multi-colour segments */}
              {(() => {
                let offset = 0
                return data.map(h => {
                  const segLen = circumference * (h.completed / totalPossible)
                  const el = (
                    <circle key={h.id} cx={cx} cy={cy} r={r} fill="none"
                      stroke={h.color} strokeWidth={stroke}
                      strokeDasharray={`${segLen} ${circumference - segLen}`}
                      strokeDashoffset={-offset}
                      transform={`rotate(-90 ${cx} ${cy})`} />
                  )
                  offset += segLen
                  return el
                })
              })()}
              <text x={cx} y={cy - 8} textAnchor="middle"
                fontSize="26" fontWeight="700" fill="var(--pine)" fontFamily="Arial">
                {Math.round(overallPct * 100)}%
              </text>
              <text x={cx} y={cy + 14} textAnchor="middle"
                fontSize="11" fill="#7a6e60" fontFamily="Arial">
                all habits
              </text>
            </svg>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginTop: '-4px' }}>
              {data.map(h => (
                <div key={h.id} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: h.color }} />
                  <span style={{ fontSize: '12px', color: 'var(--pine)', fontFamily: 'var(--font-body)' }}>{h.name}</span>
                </div>
              ))}
            </div>
          </div>
        )
      })()}
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function HabitTracker() {
  const { currentUser }             = useAuth()
  const today                       = new Date()
  const [year,  setYear]            = useState(today.getFullYear())
  const [month, setMonth]           = useState(today.getMonth())
  const [habits,    setHabits]      = useState([])
  const [newName,   setNewName]     = useState('')
  const [newColor,  setNewColor]    = useState(PRESET_COLORS[0])
  const [loading,   setLoading]     = useState(false)
  const [activeTab, setActiveTab]   = useState('grid') // 'grid' | 'chart'

  const daysInMonth  = getDaysInMonth(year, month)
  const MONTH_NAMES  = ['January','February','March','April','May','June',
                        'July','August','September','October','November','December']

  useEffect(() => {
    getHabits(currentUser.uid).then(setHabits)
  }, [currentUser])

  async function handleAddHabit() {
    if (!newName.trim()) return
    setLoading(true)
    await addHabit(currentUser.uid, newName.trim(), newColor)
    const updated = await getHabits(currentUser.uid)
    setHabits(updated)
    setNewName('')
    setLoading(false)
  }

  async function handleToggleDay(habitId, day) {
    const key = getDateKey(year, month, day)
    const habit = habits.find(h => h.id === habitId)
    const completions = habit.completions || []
    const isDone = completions.includes(key)
    const newCompletions = isDone
      ? completions.filter(d => d !== key)
      : [...completions, key]

    // Optimistic update
    setHabits(prev => prev.map(h =>
      h.id === habitId ? { ...h, completions: newCompletions } : h
    ))
    await toggleHabitDay(habitId, key, isDone)
  }

  async function handleDeleteHabit(id) {
    await deleteHabit(id)
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  return (
    <div className="inner-body">
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px 60px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '44px', marginBottom: '10px' }}>🌱</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,5vw,38px)',
            color: 'var(--pine)', fontWeight: '700', marginBottom: '8px' }}>
            Habit Tracker
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            Build streaks. Track progress. Stay consistent. 🐻
          </p>
        </div>

        {/* Add Habit */}
        <div style={{ background: 'rgba(255,255,255,0.65)', borderRadius: '18px',
          padding: '20px', border: '1.5px solid rgba(255,255,255,0.8)',
          marginBottom: '24px', boxShadow: '0 4px 16px rgba(26,16,8,0.06)' }}>
          <p style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase',
            letterSpacing: '1px', color: 'var(--pine)', opacity: 0.7, marginBottom: '14px' }}>
            Add a new habit
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <input
              className="form-input"
              style={{ flex: 1, minWidth: '160px' }}
              placeholder="e.g. Drink water, Exercise, Read..."
              value={newName}
              onChange={e => setNewName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddHabit()}
            />
            {/* Color picker */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', maxWidth: '200px' }}>
              {PRESET_COLORS.map(c => (
                <div key={c} onClick={() => setNewColor(c)} style={{
                  width: '24px', height: '24px', borderRadius: '50%',
                  background: c, cursor: 'pointer',
                  border: newColor === c ? '3px solid white' : '2px solid transparent',
                  boxShadow: newColor === c ? `0 0 0 2px ${c}` : 'none',
                  transition: 'all 0.15s ease',
                }} />
              ))}
            </div>
            <button className="card-btn" onClick={handleAddHabit}
              disabled={loading}
              style={{ whiteSpace: 'nowrap', padding: '10px 20px' }}>
              {loading ? 'Adding...' : '+ Add Habit'}
            </button>
          </div>
        </div>

        {habits.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px',
            background: 'rgba(255,255,255,0.5)', borderRadius: '18px' }}>
            <p style={{ fontSize: '32px', marginBottom: '10px' }}>🌱</p>
            <p style={{ color: 'var(--pine)', fontWeight: '600' }}>No habits yet!</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Add your first habit above to get started.</p>
          </div>
        ) : (
          <>
            {/* Tab switcher */}
            <div style={{ display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.35)',
              borderRadius: '14px', padding: '5px', marginBottom: '24px' }}>
              {[['grid', '📅 Grid View'], ['chart', '🍩 Chart View']].map(([key, label]) => (
                <button key={key} onClick={() => setActiveTab(key)} style={{
                  flex: 1, padding: '10px', border: 'none', borderRadius: '10px',
                  cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '14px',
                  fontWeight: '600', transition: 'var(--transition)',
                  background: activeTab === key ? 'var(--pine)' : 'transparent',
                  color: activeTab === key ? 'white' : 'var(--pine)',
                  boxShadow: activeTab === key ? '0 3px 12px rgba(45,74,53,0.28)' : 'none',
                }}>
                  {label}
                </button>
              ))}
            </div>

            {activeTab === 'grid' && (
              <>
                {/* Month navigation */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  marginBottom: '20px' }}>
                  <button onClick={prevMonth} style={{ background: 'rgba(255,255,255,0.6)',
                    border: '1.5px solid rgba(255,255,255,0.8)', borderRadius: '10px',
                    padding: '8px 16px', cursor: 'pointer', fontFamily: 'var(--font-body)',
                    fontWeight: '700', color: 'var(--pine)', fontSize: '16px' }}>←</button>
                  <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--pine)',
                    fontSize: '20px', fontWeight: '700' }}>
                    {MONTH_NAMES[month]} {year}
                  </h2>
                  <button onClick={nextMonth} style={{ background: 'rgba(255,255,255,0.6)',
                    border: '1.5px solid rgba(255,255,255,0.8)', borderRadius: '10px',
                    padding: '8px 16px', cursor: 'pointer', fontFamily: 'var(--font-body)',
                    fontWeight: '700', color: 'var(--pine)', fontSize: '16px' }}>→</button>
                </div>

                {/* Habit grids */}
                {habits.map(habit => {
                  const completions = habit.completions || []
                  const doneThisMonth = completions.filter(d =>
                    d.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)
                  ).length

                  return (
                    <div key={habit.id} style={{
                      background: 'rgba(255,255,255,0.65)', borderRadius: '18px',
                      padding: '18px 20px', marginBottom: '16px',
                      border: '1.5px solid rgba(255,255,255,0.8)',
                      boxShadow: '0 4px 16px rgba(26,16,8,0.06)',
                    }}>
                      {/* Habit header */}
                      <div style={{ display: 'flex', alignItems: 'center',
                        justifyContent: 'space-between', marginBottom: '14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '14px', height: '14px', borderRadius: '50%',
                            background: habit.color, flexShrink: 0 }} />
                          <span style={{ fontWeight: '700', fontSize: '15px',
                            color: 'var(--pine)', fontFamily: 'var(--font-display)' }}>
                            {habit.name}
                          </span>
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)',
                            background: 'rgba(0,0,0,0.05)', padding: '2px 8px',
                            borderRadius: '100px' }}>
                            {doneThisMonth}/{daysInMonth} days
                          </span>
                        </div>
                        <button onClick={() => handleDeleteHabit(habit.id)} style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontSize: '15px', color: 'var(--text-muted)' }}>🗑</button>
                      </div>

                      {/* 31-day grid */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {Array.from({ length: daysInMonth }, (_, i) => {
                          const day = i + 1
                          const key = getDateKey(year, month, day)
                          const isDone = completions.includes(key)
                          const isToday = day === today.getDate() &&
                            month === today.getMonth() && year === today.getFullYear()
                          return (
                            <div key={day} onClick={() => handleToggleDay(habit.id, day)}
                              title={`${MONTH_NAMES[month]} ${day}`}
                              style={{
                                width: '32px', height: '32px', borderRadius: '8px',
                                cursor: 'pointer', display: 'flex', alignItems: 'center',
                                justifyContent: 'center', fontSize: '11px',
                                fontWeight: isDone ? '700' : '500',
                                fontFamily: 'var(--font-body)',
                                background: isDone ? habit.color : 'rgba(255,255,255,0.5)',
                                color: isDone ? 'white' : 'var(--text-muted)',
                                border: isToday ? `2px solid ${habit.color}` : '1.5px solid rgba(0,0,0,0.07)',
                                transition: 'all 0.15s ease',
                                transform: isDone ? 'scale(1.05)' : 'scale(1)',
                              }}>
                              {day}
                            </div>
                          )
                        })}
                      </div>

                      {/* Mini progress bar */}
                      <div style={{ marginTop: '12px', height: '6px',
                        background: 'rgba(0,0,0,0.07)', borderRadius: '100px', overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', borderRadius: '100px',
                          background: habit.color,
                          width: `${(doneThisMonth / daysInMonth) * 100}%`,
                          transition: 'width 0.4s ease',
                        }} />
                      </div>
                    </div>
                  )
                })}
              </>
            )}

            {activeTab === 'chart' && (
              <div style={{ background: 'rgba(255,255,255,0.65)', borderRadius: '18px',
                padding: '24px', border: '1.5px solid rgba(255,255,255,0.8)',
                boxShadow: '0 4px 16px rgba(26,16,8,0.06)' }}>
                <p style={{ textAlign: 'center', fontSize: '12px', fontWeight: '700',
                  textTransform: 'uppercase', letterSpacing: '1px',
                  color: 'var(--pine)', opacity: 0.7, marginBottom: '24px' }}>
                  {MONTH_NAMES[month]} {year} · Completion Overview
                </p>
                <DonutChart habits={habits} year={year} month={month} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}