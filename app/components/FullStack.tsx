const layers = [
  {
    id: 'frontend-layer',
    label: 'Frontend',
    tech: 'React · Next.js · TypeScript',
    desc: 'Responsive, accessible interfaces with modern React patterns and server-side rendering.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    color: '#60a5fa',
  },
  {
    id: 'backend-layer',
    label: 'Backend',
    tech: 'Node.js · Express.js · APIs',
    desc: 'RESTful APIs, business logic, authentication, and seamless data processing.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    ),
    color: '#34d399',
  },
  {
    id: 'database-layer',
    label: 'Database',
    tech: 'MongoDB · PostgreSQL · MySQL',
    desc: 'Structured data storage, efficient querying, and scalable database architecture.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>
      </svg>
    ),
    color: '#f59e0b',
  },
];

export default function FullStack() {
  return (
    <section
      id="fullstack"
      style={{
        padding: '96px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="section-container">
        {/* Heading */}
        <div style={{ marginBottom: '56px' }}>
          <p className="section-label">How I Build</p>
          <h2 className="section-title">Full Stack Development</h2>
          <p className="section-subtitle">
            End-to-end development across all layers of a modern web application.
          </p>
        </div>

        {/* Flow diagram */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0',
            maxWidth: '640px',
            margin: '0 auto',
          }}
        >
          {layers.map((layer, i) => (
            <div key={layer.id} style={{ width: '100%' }}>
              {/* Layer card */}
              <div
                id={layer.id}
                className="card"
                style={{
                  padding: '24px 28px',
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'flex-start',
                  borderLeft: `3px solid ${layer.color}`,
                  borderRadius: '10px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    background: `${layer.color}18`,
                    border: `1px solid ${layer.color}30`,
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: layer.color,
                    flexShrink: 0,
                  }}
                >
                  {layer.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
                    <h3
                      style={{
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {layer.label}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        color: layer.color,
                        fontWeight: 500,
                        fontFamily: 'var(--font-geist-mono), monospace',
                      }}
                    >
                      {layer.tech}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.6 }}>
                    {layer.desc}
                  </p>
                </div>
              </div>

              {/* Connector — not after last */}
              {i < layers.length - 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4px 0' }}>
                  <div className="flow-connector" />
                  <div
                    aria-hidden="true"
                    style={{
                      width: 0,
                      height: 0,
                      borderLeft: '5px solid transparent',
                      borderRight: '5px solid transparent',
                      borderTop: '6px solid rgba(59,130,246,0.3)',
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
