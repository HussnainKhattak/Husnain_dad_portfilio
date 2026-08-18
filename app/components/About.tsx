const featureCards = [
  {
    id: 'clean-code',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: 'Clean Code',
    desc: 'Writing maintainable, well-structured code following best practices and design patterns.',
  },
  {
    id: 'responsive',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    title: 'Responsive Development',
    desc: 'Building interfaces that work flawlessly across all devices and screen sizes.',
  },
  {
    id: 'problem-solving',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    title: 'Problem Solving',
    desc: 'Approaching complex challenges with structured thinking and efficient solutions.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '96px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="section-container">
        <div
          style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '72px', alignItems: 'start' }}
          className="about-grid"
        >
          {/* Left — heading */}
          <div>
            <p className="section-label">Full Stack Developer</p>
            <h2 className="section-title">About Me</h2>
            <div
              style={{
                width: '40px',
                height: '3px',
                background: 'var(--accent)',
                borderRadius: '2px',
                marginTop: '16px',
              }}
              aria-hidden="true"
            />
          </div>

          {/* Right — content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.97rem' }}>
                I&apos;m a detail-oriented Full Stack Web Developer dedicated to engineering robust,
                scalable, and high-performance web applications. My approach bridges the gap
                between user experience and technical architecture — I care equally about how
                things look and how they work under the hood.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.97rem' }}>
                My development work spans the full spectrum — from building interactive frontend
                interfaces with React and Next.js to designing backend APIs with Node.js and Express,
                integrating databases like MongoDB and PostgreSQL, and implementing authentication systems.
                I believe in continuous learning and staying current with modern web development practices.
              </p>
            </div>

            {/* Feature cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
              {featureCards.map((card) => (
                <div
                  key={card.id}
                  id={`about-card-${card.id}`}
                  className="card"
                  style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      background: 'var(--accent-dim)',
                      border: '1px solid rgba(59,130,246,0.2)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      flexShrink: 0,
                    }}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '5px' }}>
                      {card.title}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
