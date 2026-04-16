// src/pages/Suggestions.jsx
import { useState } from 'react'

const TABS = [
  {
    key: 'mental', icon: '🧠', label: 'Mental',
    tips: [
      { title: 'Box breathing', desc: 'Inhale 4 counts, hold 4, exhale 4, hold 4. Repeat 4 times to calm your nervous system.' },
      { title: 'Brain dump', desc: 'Set a timer for 5 minutes and write every thought racing through your mind — no editing.' },
      { title: '5-4-3-2-1 grounding', desc: 'Name 5 things you see, 4 you hear, 3 you can touch, 2 you smell, 1 you taste.' },
      { title: 'Read something light', desc: 'Even 10 pages of a gentle book gives your overthinking brain a much-needed rest.' },
      { title: 'Progressive relaxation', desc: 'Tense each muscle group for 5 seconds, then release — start from your toes upward.' },
      { title: 'Sound bath', desc: 'Put on brown noise, rain sounds, or lo-fi music and let your mind float for 10 minutes.' },
    ],
  },
  {
    key: 'physical', icon: '🏃', label: 'Physical',
    tips: [
      { title: 'Drink water', desc: 'Seriously — right now. Dehydration quietly causes low mood, brain fog, and fatigue.' },
      { title: 'Take a walk', desc: 'Even 10 minutes outside resets cortisol, boosts serotonin, and clears your head.' },
      { title: 'Gentle stretch', desc: 'Roll your neck slowly, reach your arms up, touch your toes. Release where you\'re tight.' },
      { title: 'Shake it out', desc: 'Literally shake your hands, arms, and shoulders for 30 seconds to release stored tension.' },
      { title: 'Rest your eyes', desc: 'Close them for 2 full minutes — not your phone, just darkness. It recharges more than you think.' },
      { title: 'Eat something nourishing', desc: 'A small snack with protein or fruit can shift your mood in 15 minutes.' },
    ],
  },
  {
    key: 'social', icon: '💛', label: 'Social',
    tips: [
      { title: 'Send a kind text', desc: 'Reach out to one person and say something warm — it uplifts both of you.' },
      { title: 'Plan a coffee', desc: 'Text a friend to meet up this week. Something to look forward to changes your whole energy.' },
      { title: 'Thank someone', desc: 'Tell a person in your life something specific you appreciate about them today.' },
      { title: 'Spend time with a pet', desc: 'Or a neighbour\'s pet! Even 5 minutes with an animal is proven to lower stress.' },
      { title: 'Talk it out', desc: 'Call someone you trust — not to fix anything, just to be heard. Venting is healthy.' },
      { title: 'Play something together', desc: 'A quick online game, board game, or even a shared playlist with someone you care about.' },
    ],
  },
  {
    key: 'creative', icon: '🎨', label: 'Creative',
    tips: [
      { title: 'Free doodle', desc: 'Open a notebook and draw anything — shapes, patterns, scribbles — with zero goal or judgment.' },
      { title: 'Write a tiny story', desc: '5 sentences about a character who is definitely not you. It\'s surprisingly therapeutic.' },
      { title: 'Make a playlist', desc: 'Curate songs for a specific feeling or moment. Call it whatever you want.' },
      { title: 'Photo walk', desc: 'Take your phone and photograph 10 things that catch your eye — no filter needed.' },
      { title: 'Rearrange something', desc: 'Move objects on your desk, restyle a shelf. Small visual changes refresh your space and mind.' },
      { title: 'Cook something new', desc: 'Find a simple recipe with 5 ingredients or less and make it. Food as creativity counts.' },
    ],
  },
]

export default function Suggestions() {
  const [activeTab, setActiveTab] = useState('mental')
  const currentTab = TABS.find(t => t.key === activeTab)

  return (
    <div className="inner-body">
      <div className="inner-page">
        <div className="page-card" style={{ maxWidth: '520px' }}>
          <div className="page-card-bear">🌿</div>
          <h2 className="page-title">Fun Suggestions</h2>
          <p className="page-subtitle">Browse by category — pick what you need right now.</p>

          {/* Tab bar */}
          <div style={{
            display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.35)',
            borderRadius: '14px', padding: '5px', marginBottom: '24px',
          }}>
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  flex: 1, padding: '9px 6px', border: 'none',
                  borderRadius: '10px', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: '600',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px',
                  background: activeTab === tab.key ? 'var(--pine)' : 'transparent',
                  color: activeTab === tab.key ? 'white' : 'rgba(61,37,30,0.6)',
                  boxShadow: activeTab === tab.key ? '0 3px 12px rgba(45,74,53,0.28)' : 'none',
                  transition: 'var(--transition)',
                }}
              >
                <span style={{ fontSize: '18px' }}>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
            {currentTab.tips.map(tip => (
              <div key={tip.title} style={{
                background: 'rgba(255,255,255,0.55)', border: '1.5px solid rgba(255,255,255,0.7)',
                borderRadius: '12px', padding: '13px 16px', textAlign: 'left',
                transition: 'var(--transition)',
              }}>
                <strong style={{ fontSize: '14px', color: 'var(--pine)', display: 'block', marginBottom: '3px' }}>
                  {tip.title}
                </strong>
                <span style={{ fontSize: '13.5px', color: 'var(--pine)', lineHeight: '1.55', opacity: 0.85 }}>
                  {tip.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
