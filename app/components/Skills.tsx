const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    color: '#60a5fa',
    skills: [
      { name: 'HTML', icon: '🌐' },
      { name: 'CSS', icon: '🎨' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'React', icon: '⚛️' },
      { name: 'Next.js', icon: '▲' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    color: '#34d399',
    skills: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express.js', icon: '🚂' },
      { name: 'REST APIs', icon: '🔌' },
      { name: 'Authentication', icon: '🔐' },
      { name: 'API Integration', icon: '🔗' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    color: '#f59e0b',
    skills: [
      { name: 'MongoDB', icon: '🍃' },
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MySQL', icon: '🗄️' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Workflow',
    color: '#a78bfa',
    skills: [
      { name: 'Git', icon: '🌿' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'VS Code', icon: '💻' },
      { name: 'npm', icon: '📦' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '96px 0' }}>
      <div className="section-container">
        {/* Heading */}
        <div style={{ marginBottom: '56px' }}>
          <p className="section-label">What I Work With</p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Categories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {skillCategories.map((cat) => (
            <div key={cat.id} id={`skills-${cat.id}`}>
              {/* Category header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div
                  style={{
                    width: '3px',
                    height: '18px',
                    background: cat.color,
                    borderRadius: '2px',
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                />
                <h3
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: cat.color,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  {cat.label}
                </h3>
              </div>

              {/* Skill cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                  gap: '10px',
                }}
              >
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-card"
                    id={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    role="listitem"
                  >
                    <span style={{ fontSize: '1.1rem', lineHeight: 1 }} aria-hidden="true">
                      {skill.icon}
                    </span>
                    <span
                      style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-primary)' }}
                    >
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
