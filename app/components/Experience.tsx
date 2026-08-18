const experienceItems = [
  {
    id: 'exp-fullstack',
    role: 'Self Projects — Full Stack Web Development',
    type: 'Personal Projects',
    period: 'Ongoing',
    skills: [
      'Frontend development with React and Next.js',
      'Backend API development with Node.js and Express.js',
      'Database design and integration (MongoDB, PostgreSQL)',
      'User authentication and authorization systems',
      'REST API design and third-party API integration',
      'Responsive UI/UX implementation',
      'Version control and collaboration with Git/GitHub',
      'Application deployment and hosting',
    ],
  },
];

const learningItems = [
  {
    id: 'learning-python',
    title: 'Python',
    desc: 'Expanding into backend scripting, automation, and data-related development.',
    icon: '🐍',
    color: '#f59e0b',
  },
  {
    id: 'learning-fullstack',
    title: 'Advanced Full Stack Patterns',
    desc: 'Continuously deepening expertise in scalable architecture, performance, and modern tooling.',
    icon: '⚡',
    color: '#60a5fa',
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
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
          <p className="section-label">Background</p>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            Building expertise through hands-on full-stack development projects.
          </p>
        </div>

        {/* Timeline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'start',
          }}
          className="experience-grid"
        >
          {/* Left — Experience */}
          <div>
            <h3
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: '20px',
              }}
            >
              Development Experience
            </h3>
            {experienceItems.map((item) => (
              <div
                key={item.id}
                id={item.id}
                style={{
                  position: 'relative',
                  paddingLeft: '20px',
                  borderLeft: '2px solid rgba(59,130,246,0.25)',
                }}
              >
                {/* Dot */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-5px',
                    top: '6px',
                    width: '8px',
                    height: '8px',
                    background: 'var(--accent)',
                    borderRadius: '50%',
                    border: '2px solid var(--bg-secondary)',
                  }}
                />

                <div className="card" style={{ padding: '20px 22px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '3px' }}>
                        {item.role}
                      </h4>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          padding: '2px 8px',
                          background: 'var(--accent-dim)',
                          color: '#93c5fd',
                          borderRadius: '4px',
                          fontWeight: 500,
                          border: '1px solid rgba(59,130,246,0.2)',
                        }}
                      >
                        {item.type}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {item.period}
                    </span>
                  </div>

                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '7px', listStyle: 'none' }}>
                    {item.skills.map((s, i) => (
                      <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <span style={{ color: 'var(--accent)', marginTop: '3px', flexShrink: 0, fontSize: '0.65rem' }}>▸</span>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Right — Currently Learning */}
          <div>
            <h3
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: '20px',
              }}
            >
              Currently Learning
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {learningItems.map((item) => (
                <div
                  key={item.id}
                  id={item.id}
                  className="card"
                  style={{
                    padding: '18px 20px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start',
                    borderLeft: `3px solid ${item.color}`,
                  }}
                >
                  <span style={{ fontSize: '1.4rem', lineHeight: 1, flexShrink: 0 }} aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '5px' }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}

              {/* Growth note */}
              <div
                style={{
                  padding: '16px 18px',
                  background: 'rgba(59,130,246,0.04)',
                  border: '1px solid rgba(59,130,246,0.12)',
                  borderRadius: '8px',
                  fontSize: '0.83rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.65,
                }}
              >
                <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Committed to growth</span> — continuously
                improving through building real projects, reading documentation, and exploring new
                tools in the modern web development ecosystem.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .experience-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
