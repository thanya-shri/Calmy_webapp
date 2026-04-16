// src/pages/Quote.jsx
import { useState } from 'react'

const MOOD_DATA = {
  happy: {
    bear: '🐻😊', label: 'Happy',
    quotes: [
      'Joy is not in things — it is in you. Keep shining! 🌟',
      'Your smile today could be someone\'s reason to smile back. 😊',
      'Happiness looks beautiful on you. Carry it everywhere. 🌼',
      'Good energy is contagious — spread yours freely! ✨',
      'This is a great day to do something you love. Go for it! 🎉',
    ],
    activities: [
      'Text someone you care about just to say you\'re thinking of them 💛',
      'Go for a walk and try to spot 5 beautiful things 🌸',
      'Write down 3 things that made you smile today 📝',
      'Try a new snack or recipe you\'ve been curious about 🍓',
      'Put on your favourite song and dance — no audience needed 🎶',
    ],
  },
  neutral: {
    bear: '🐻😐', label: 'Neutral',
    quotes: [
      'Not every day has to sparkle. Steady is still moving forward. 🌿',
      'Neutral days are where you quietly recharge. That\'s okay. 🤍',
      'It\'s alright to just be. You don\'t have to feel anything special. ☁️',
      'Even a calm sea has depth. Your peace matters. 🌊',
      'Rest is productive. Simply being here is enough. 🌱',
    ],
    activities: [
      'Make a warm drink, sit by a window and do nothing for 5 minutes ☕',
      'Tidy one small corner of your space — small order, big energy shift 🧹',
      'Read a few pages of a book you\'ve been meaning to start 📖',
      'Doodle freely for 10 minutes with zero rules or goals 🎨',
      'Take a gentle walk with no destination in mind 🚶',
    ],
  },
  sad: {
    bear: '🐻😔', label: 'Sad',
    quotes: [
      'It\'s okay to feel sad. Your feelings are real and they matter. 🤎',
      'Even the darkest clouds eventually move on. Hold on. 🌤️',
      'You don\'t have to be okay right now. Just be here. 🌿',
      'Sadness is not weakness — it takes real strength to feel fully. 💙',
      'Be gentle with yourself today. You deserve that kindness. 🐻',
    ],
    activities: [
      'Wrap yourself in a cozy blanket and rest without any guilt 🫂',
      'Write freely in your journal — don\'t filter, just let it out 📓',
      'Watch something warm and comforting — a familiar show or film 🎬',
      'Make a warm drink and sit with it quietly, no distractions 🍵',
      'Put on soft music and let yourself feel — it\'s healing 🎶',
    ],
  },
  stressed: {
    bear: '🐻😮‍💨', label: 'Stressed',
    quotes: [
      'You cannot pour from an empty cup. Rest is not laziness. 🌿',
      'One thing at a time. You don\'t have to solve it all right now. 🧘',
      'Breathe. This is temporary. You\'ve survived every hard day so far. 💪',
      'Progress over perfection. Small steps still count. 🌱',
      'You are doing better than you think you are. Truly. ✨',
    ],
    activities: [
      'Box breathing: inhale 4, hold 4, exhale 4, hold 4 — repeat 4 times 🧘‍♀️',
      'Write every racing thought on paper right now — brain dump it out 📝',
      'Step outside for 5 minutes of fresh air with no phone 🌬️',
      'Squeeze something soft, roll your shoulders, unclench your jaw 🤝',
      'Pick just ONE task for the next 30 minutes and ignore everything else ✅',
    ],
  },
  angry: {
    bear: '🐻🔥', label: 'Angry',
    quotes: [
      'Anger is valid. What you do with it is what matters. 🌊',
      'Your feelings make sense. Take a breath before you react. 🌿',
      'You are more than this moment of fire. Let it pass. 💨',
      'Strength is feeling this fully and still choosing wisely. 🦁',
      'It\'s okay to be angry. Be kind to yourself while you feel it. 🤎',
    ],
    activities: [
      'Go somewhere private and take 5 very loud, deep exhales 💨',
      'Write an angry letter you\'ll never send — get it all out 📝',
      'Do 10 jumping jacks or run in place to release the tension 🏃',
      'Splash cold water on your face and wrists — it genuinely helps 💧',
      'Count slowly from 20 backwards before saying or doing anything 🔢',
    ],
  },
}

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)] }

export default function Quote() {
  const [mood,     setMood]     = useState(null)
  const [quote,    setQuote]    = useState('Select a mood above to get your quote ✨')
  const [activity, setActivity] = useState('Your personalised activity will appear here 🌿')
  const [fadeKey,  setFadeKey]  = useState(0)

  function selectMood(key) {
    setMood(key)
    const d = MOOD_DATA[key]
    setQuote(rand(d.quotes))
    setActivity(rand(d.activities))
    setFadeKey(k => k + 1)
  }

  function generate() {
    if (!mood) return
    const d = MOOD_DATA[mood]
    setQuote(rand(d.quotes))
    setActivity(rand(d.activities))
    setFadeKey(k => k + 1)
  }

  return (
    <div className="inner-body">
      <div className="inner-page">
        <div className="page-card" style={{ maxWidth: '480px' }}>
          <div className="page-card-bear">
            {mood ? MOOD_DATA[mood].bear : '✨'}
          </div>
          <h2 className="page-title">Uplift Your Day</h2>
          <p className="page-subtitle">Pick your mood to get a matching quote and activity.</p>

          {/* Mood pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap',
            justifyContent: 'center', marginBottom: '20px' }}>
            {Object.entries(MOOD_DATA).map(([key, d]) => (
              <button
                key={key}
                onClick={() => selectMood(key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '7px 14px', borderRadius: '100px',
                  border: `2px solid ${mood === key ? 'var(--pine)' : 'rgba(61,37,30,0.18)'}`,
                  background: mood === key ? 'var(--pine)' : 'rgba(255,255,255,0.5)',
                  color: mood === key ? 'white' : 'var(--pine)',
                  cursor: 'pointer', fontSize: '13.5px', fontWeight: '600',
                  fontFamily: 'var(--font-body)', transition: 'var(--transition)',
                }}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Quote output */}
          <div key={`q-${fadeKey}`} style={{
            background: 'white', border: '1.5px solid rgba(61,37,30,0.1)',
            borderRadius: '14px', padding: '18px 20px', marginBottom: '12px',
            textAlign: 'left', animation: 'fadeSlideUp 0.35s ease both'
          }}>
            <p style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '0.9px', color: 'var(--pine)', opacity: 0.65, marginBottom: '7px' }}>
              💬 Quote
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic',
              fontSize: '16px', color: 'var(--black-soft)', lineHeight: '1.6' }}>
              {quote}
            </p>
          </div>

          {/* Activity output */}
          <div key={`a-${fadeKey}`} style={{
            background: 'rgba(58,67,64,0.07)', border: '1.5px solid rgba(58,67,64,0.13)',
            borderRadius: '14px', padding: '18px 20px', marginBottom: '20px',
            textAlign: 'left', animation: 'fadeSlideUp 0.35s ease both'
          }}>
            <p style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '0.9px', color: 'var(--pine)', opacity: 0.65, marginBottom: '7px' }}>
              🎯 Activity
            </p>
            <p style={{ fontSize: '14.5px', fontWeight: '500',
              color: 'var(--pine)', lineHeight: '1.6' }}>
              {activity}
            </p>
          </div>

          <button className="card-btn" onClick={generate}>Generate Again ✦</button>
        </div>
      </div>
    </div>
  )
}
