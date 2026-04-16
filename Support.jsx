// src/pages/Support.jsx
export default function Support() {
  const faqs = [
    { q: 'Is my journal private?', a: 'Yes — your data is stored in Firebase and only accessible with your account login. No one else can see it.' },
    { q: 'Can I delete my entries?', a: 'Yes! Each journal entry and reminder has a delete button. Your data is fully in your control.' },
    { q: 'Is Calmy free?', a: 'Completely free. No subscription, no ads, no hidden costs.' },
    { q: 'Is my data safe?', a: 'Calmy uses Firebase by Google, with security rules ensuring only you can access your own data.' },
  ]

  const contacts = [
    { label: 'National Institute of Mental Health and Neurosciences (NIMHANS) Helpline', value: '080-46110007', icon: '💬' },
    { label: 'KIRAN Helpline',       value: '800-5990019',            icon: '📞' },
    { label: 'Mind Helpline',    value: '0300 123 3393',      icon: '🧠' },
  ]

  return (
    <div className="inner-body">
      <div className="inner-page">
        <div className="page-card" style={{ maxWidth: '560px' }}>
          <div className="page-card-bear">🤍</div>
          <h2 className="page-title">Support</h2>
          <p className="page-subtitle">You are never alone. Help is always here.</p>

          {/* Emergency contacts */}
          <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '1px', color: 'var(--pine)', opacity: 0.7,
              marginBottom: '12px', textAlign: 'left' }}>
              Emergency contacts
            </p>
            {contacts.map(c => (
              <div key={c.label} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                background: 'rgba(255,255,255,0.55)', borderRadius: '12px',
                padding: '12px 16px', marginBottom: '8px', textAlign: 'left',
                border: '1.5px solid rgba(255,255,255,0.7)'
              }}>
                <span style={{ fontSize: '22px' }}>{c.icon}</span>
                <div>
                  <p style={{ fontWeight: '600', fontSize: '14px', color: 'var(--pine)' }}>{c.label}</p>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '1px', color: 'var(--pine)', opacity: 0.7,
              marginBottom: '12px', textAlign: 'left' }}>
              FAQ
            </p>
            {faqs.map(f => (
              <div key={f.q} style={{
                background: 'rgba(255,255,255,0.55)', borderRadius: '12px',
                padding: '14px 16px', marginBottom: '8px', textAlign: 'left',
                border: '1.5px solid rgba(255,255,255,0.7)'
              }}>
                <p style={{ fontWeight: '600', fontSize: '14px', color: 'var(--pine)', marginBottom: '5px' }}>
                  {f.q}
                </p>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: '1.55' }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
