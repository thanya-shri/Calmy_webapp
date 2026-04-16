// src/pages/Weekly.jsx
import { useState, useEffect } from 'react'
import { useAuth }             from '../context/AuthContext'
import { getMoods }            from '../firebase/firestore'

const ALL_MOODS  = ['Happy', 'Neutral', 'Sad', 'Stressed', 'Angry']
const MOOD_EMOJI = { Happy:'😊', Neutral:'😑', Sad:'😔', Stressed:'😵‍💫', Angry:'😠' }
const MOOD_VALUE = { Happy: 5, Neutral: 3, Sad: 2, Stressed: 1, Angry: 1 }
const MOOD_COLOR = {
  Happy:   '#2d4a35',
  Neutral: '#7a8c7e',
  Sad:     '#5c7a9e',
  Stressed:'#d97706',
  Angry:   '#dc2626',
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

const MONTH_NAMES = ['January','February','March','April','May','June',
  'July','August','September','October','November','December']

// ── Line Chart ────────────────────────────────────────────────────────────────
function LineChart({ entries, year, month }) {
  const days = getDaysInMonth(year, month)
  const W = 600, H = 200, PAD = { top: 20, right: 20, bottom: 30, left: 30 }
  const chartW = W - PAD.left - PAD.right
  const chartH = H - PAD.top  - PAD.bottom

  // Build day → mood value map (last mood logged that day wins)
  const dayMap = {}
  entries.forEach(e => {
    const d = e.createdAt?.toDate?.()
    if (!d) return
    const eYear  = d.getFullYear()
    const eMonth = d.getMonth()
    const eDay   = d.getDate()
    if (eYear === year && eMonth === month) {
      dayMap[eDay] = MOOD_VALUE[e.mood] || 3
    }
  })

  // Only days that have data
  const dataPoints = Object.entries(dayMap)
    .map(([d, v]) => ({ day: Number(d), value: v }))
    .sort((a, b) => a.day - b.day)

  if (dataPoints.length === 0) return (
    <div style={{ height: '200px', display:'flex', alignItems:'center',
      justifyContent:'center', color:'var(--text-muted)', fontSize:'14px' }}>
      No mood data this month yet 🌿
    </div>
  )

  const xScale = d => PAD.left + ((d - 1) / (days - 1)) * chartW
  const yScale = v => PAD.top  + (1 - (v - 1) / 4) * chartH

  // Build SVG path
  const points = dataPoints.map(p => `${xScale(p.day)},${yScale(p.value)}`)
  const linePath = `M ${points.join(' L ')}`

  // Area path (fill under line)
  const areaPath = `M ${xScale(dataPoints[0].day)},${yScale(dataPoints[0].value)} `
    + dataPoints.slice(1).map(p => `L ${xScale(p.day)},${yScale(p.value)}`).join(' ')
    + ` L ${xScale(dataPoints[dataPoints.length-1].day)},${PAD.top + chartH}`
    + ` L ${xScale(dataPoints[0].day)},${PAD.top + chartH} Z`

  // Y axis labels
  const yLabels = [
    { v:5, label:'😊' }, { v:3, label:'😑' }, { v:1, label:'😠' }
  ]

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto' }}>
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#2d4a35" stopOpacity="0.25"/>
          <stop offset="100%" stopColor="#2d4a35" stopOpacity="0.03"/>
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {[1,2,3,4,5].map(v => (
        <line key={v} x1={PAD.left} y1={yScale(v)}
          x2={PAD.left + chartW} y2={yScale(v)}
          stroke="rgba(0,0,0,0.07)" strokeWidth="1" strokeDasharray="4,4" />
      ))}

      {/* Area fill */}
      <path d={areaPath} fill="url(#areaGrad)" />

      {/* Line */}
      <path d={linePath} fill="none" stroke="#2d4a35"
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Dots */}
      {dataPoints.map(p => (
        <g key={p.day}>
          <circle cx={xScale(p.day)} cy={yScale(p.value)} r="5"
            fill="white" stroke="#2d4a35" strokeWidth="2.5" />
          <circle cx={xScale(p.day)} cy={yScale(p.value)} r="2.5"
            fill="#2d4a35" />
        </g>
      ))}

      {/* X axis — day numbers */}
      {dataPoints.map(p => (
        <text key={p.day} x={xScale(p.day)} y={H - 6}
          textAnchor="middle" fontSize="10" fill="#7a6e60" fontFamily="Arial">
          {p.day}
        </text>
      ))}

      {/* Y axis emoji labels */}
      {yLabels.map(l => (
        <text key={l.v} x={PAD.left - 6} y={yScale(l.v) + 4}
          textAnchor="end" fontSize="12" fontFamily="Arial">
          {l.label}
        </text>
      ))}
    </svg>
  )
}

// ── Donut Chart ───────────────────────────────────────────────────────────────
function DonutChart({ counts, total }) {
  const cx = 90, cy = 90, r = 65, stroke = 22
  const circumference = 2 * Math.PI * r
  let offset = 0

  const segments = ALL_MOODS
    .filter(m => counts[m] > 0)
    .map(m => {
      const pct    = counts[m] / total
      const len    = circumference * pct
      const seg    = { mood: m, pct, len, offset }
      offset      += len
      return seg
    })

  return (
    <div style={{ display:'flex', alignItems:'center', gap:'20px', flexWrap:'wrap',
      justifyContent:'center' }}>
      <svg width="180" height="180" viewBox="0 0 180 180">
        {/* Background */}
        <circle cx={cx} cy={cy} r={r} fill="none"
          stroke="rgba(0,0,0,0.07)" strokeWidth={stroke} />
        {/* Segments */}
        {segments.map(s => (
          <circle key={s.mood} cx={cx} cy={cy} r={r} fill="none"
            stroke={MOOD_COLOR[s.mood]} strokeWidth={stroke}
            strokeDasharray={`${s.len} ${circumference - s.len}`}
            strokeDashoffset={-s.offset}
            transform={`rotate(-90 ${cx} ${cy})`}
            strokeLinecap="butt"
          />
        ))}
        {/* Centre */}
        <text x={cx} y={cy - 6} textAnchor="middle"
          fontSize="28" fontWeight="700" fill="#2d4a35" fontFamily="Arial">
          {total}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle"
          fontSize="11" fill="#7a6e60" fontFamily="Arial">
          check-ins
        </text>
      </svg>

      {/* Legend */}
      <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
        {ALL_MOODS.filter(m => counts[m] > 0).map(m => (
          <div key={m} style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <div style={{ width:'12px', height:'12px', borderRadius:'50%',
              background: MOOD_COLOR[m], flexShrink:0 }} />
            <span style={{ fontSize:'13px', color:'var(--pine)',
              fontFamily:'var(--font-body)', fontWeight:'500' }}>
              {MOOD_EMOJI[m]} {m}
            </span>
            <span style={{ fontSize:'13px', color:'var(--text-muted)',
              fontFamily:'var(--font-body)', marginLeft:'auto', paddingLeft:'12px' }}>
              {counts[m]}×
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function Weekly() {
  const { currentUser }       = useAuth()
  const today                 = new Date()
  const [year,  setYear]      = useState(today.getFullYear())
  const [month, setMonth]     = useState(today.getMonth())
  const [entries, setEntries] = useState([])
  const [activeTab, setTab]   = useState('line') // 'line' | 'donut'

  useEffect(() => {
    getMoods(currentUser.uid).then(setEntries)
  }, [currentUser])

  // Filter to selected month
  const monthEntries = entries.filter(e => {
    const d = e.createdAt?.toDate?.()
    return d && d.getFullYear() === year && d.getMonth() === month
  })

  // Count per mood
  const counts = {}
  ALL_MOODS.forEach(m => { counts[m] = 0 })
  monthEntries.forEach(e => { if (counts[e.mood] !== undefined) counts[e.mood]++ })
  const total = monthEntries.length

  const topMood = total > 0
    ? ALL_MOODS.reduce((a, b) => counts[a] >= counts[b] ? a : b)
    : null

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
      <div style={{ maxWidth:'680px', margin:'0 auto', padding:'100px 20px 60px' }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'28px' }}>
          <div style={{ fontSize:'44px', marginBottom:'10px' }}>📊</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(26px,5vw,38px)',
            color:'var(--pine)', fontWeight:'700', marginBottom:'6px' }}>
            Monthly Mood Chart
          </h1>
          <p style={{ color:'var(--text-muted)', fontSize:'14px' }}>
            Visualise your emotional patterns over time 🌿
          </p>
        </div>

        {/* Month navigation */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
          marginBottom:'20px' }}>
          <button onClick={prevMonth} style={{ background:'rgba(255,255,255,0.6)',
            border:'1.5px solid rgba(255,255,255,0.8)', borderRadius:'10px',
            padding:'8px 16px', cursor:'pointer', fontFamily:'var(--font-body)',
            fontWeight:'700', color:'var(--pine)', fontSize:'16px' }}>←</button>
          <h2 style={{ fontFamily:'var(--font-display)', color:'var(--pine)',
            fontSize:'20px', fontWeight:'700' }}>
            {MONTH_NAMES[month]} {year}
          </h2>
          <button onClick={nextMonth} style={{ background:'rgba(255,255,255,0.6)',
            border:'1.5px solid rgba(255,255,255,0.8)', borderRadius:'10px',
            padding:'8px 16px', cursor:'pointer', fontFamily:'var(--font-body)',
            fontWeight:'700', color:'var(--pine)', fontSize:'16px' }}>→</button>
        </div>

        {/* Top mood badge */}
        {topMood && (
          <div style={{ background:'rgba(255,255,255,0.65)', borderRadius:'16px',
            padding:'14px 20px', marginBottom:'20px', display:'flex',
            alignItems:'center', justifyContent:'space-between',
            border:'1.5px solid rgba(255,255,255,0.8)',
            boxShadow:'0 4px 16px rgba(26,16,8,0.06)' }}>
            <div>
              <p style={{ fontSize:'11px', fontWeight:'700', textTransform:'uppercase',
                letterSpacing:'1px', color:'var(--pine)', opacity:0.6, marginBottom:'4px' }}>
                Most frequent mood
              </p>
              <p style={{ fontSize:'20px', fontWeight:'700', color:'var(--pine)',
                fontFamily:'var(--font-display)' }}>
                {MOOD_EMOJI[topMood]} {topMood}
              </p>
            </div>
            <div style={{ textAlign:'right' }}>
              <p style={{ fontSize:'11px', fontWeight:'700', textTransform:'uppercase',
                letterSpacing:'1px', color:'var(--pine)', opacity:0.6, marginBottom:'4px' }}>
                Total check-ins
              </p>
              <p style={{ fontSize:'28px', fontWeight:'700', color:'var(--pine)',
                fontFamily:'var(--font-display)' }}>{total}</p>
            </div>
          </div>
        )}

        {/* Tab switcher */}
        <div style={{ display:'flex', gap:'6px', background:'rgba(255,255,255,0.35)',
          borderRadius:'14px', padding:'5px', marginBottom:'20px' }}>
          {[['line','📈 Line Chart'], ['donut','🍩 Mood Count']].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{
              flex:1, padding:'10px', border:'none', borderRadius:'10px',
              cursor:'pointer', fontFamily:'var(--font-body)', fontSize:'14px',
              fontWeight:'600', transition:'var(--transition)',
              background: activeTab === key ? 'var(--pine)' : 'transparent',
              color: activeTab === key ? 'white' : 'var(--pine)',
              boxShadow: activeTab === key ? '0 3px 12px rgba(45,74,53,0.28)' : 'none',
            }}>
              {label}
            </button>
          ))}
        </div>

        {/* Charts */}
        <div style={{ background:'rgba(255,255,255,0.65)', borderRadius:'18px',
          padding:'24px', border:'1.5px solid rgba(255,255,255,0.8)',
          boxShadow:'0 4px 16px rgba(26,16,8,0.06)' }}>

          {activeTab === 'line' && (
            <>
              <p style={{ fontSize:'12px', fontWeight:'700', textTransform:'uppercase',
                letterSpacing:'1px', color:'var(--pine)', opacity:0.6, marginBottom:'16px' }}>
                Mood over time — {MONTH_NAMES[month]}
              </p>
              <LineChart entries={monthEntries} year={year} month={month} />
              {/* Mood emoji key */}
              <div style={{ display:'flex', justifyContent:'center', gap:'16px',
                marginTop:'16px', flexWrap:'wrap' }}>
                {ALL_MOODS.map(m => (
                  <div key={m} style={{ display:'flex', alignItems:'center', gap:'4px' }}>
                    <div style={{ width:'8px', height:'8px', borderRadius:'50%',
                      background: MOOD_COLOR[m] }} />
                    <span style={{ fontSize:'12px', color:'var(--text-muted)',
                      fontFamily:'var(--font-body)' }}>
                      {MOOD_EMOJI[m]} {m}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'donut' && (
            <>
              <p style={{ fontSize:'12px', fontWeight:'700', textTransform:'uppercase',
                letterSpacing:'1px', color:'var(--pine)', opacity:0.6, marginBottom:'20px',
                textAlign:'center' }}>
                Mood Count — {MONTH_NAMES[month]}
              </p>
              {total === 0 ? (
                <p style={{ textAlign:'center', color:'var(--text-muted)', fontSize:'14px',
                  padding:'20px' }}>
                  No check-ins yet this month 🌿
                </p>
              ) : (
                <DonutChart counts={counts} total={total} />
              )}
            </>
          )}
        </div>

      </div>+
      
    </div>
  )
}