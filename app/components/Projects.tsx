const projects = [
  {
    id: 'peshawar-property-hub',
    name: 'Peshawar Property Hub',
    description:
      'A full-stack property platform that allows users to create, manage, and browse property listings with a clean, intuitive interface and robust backend.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
    features: ['Authentication', 'Database', 'Image Upload', 'CRUD', 'Responsive UI'],
    github: 'https://github.com/HussnainKhattak',
    live: null,
    placeholder: false,
  },
  {
    id: 'project-placeholder-1',
    name: 'Project Coming Soon',
    description:
      'A new project currently in development. Check back soon or visit my GitHub to see my latest work and experiments.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['In Development'],
    github: 'https://github.com/HussnainKhattak',
    live: null,
    placeholder: true,
  },
];

function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '96px 0' }}>
      <div className="section-container">
        {/* Heading */}
        <div style={{ marginBottom: '56px' }}>
          <p className="section-label">My Work</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Selected projects showcasing my development skills and technical depth.
          </p>
        </div>

        {/* Projects grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {projects.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                opacity: project.placeholder ? 0.6 : 1,
              }}
            >
              {/* Project image / placeholder */}
              <div
                style={{
                  height: '180px',
                  background: project.placeholder
                    ? 'linear-gradient(135deg, #111118 0%, #161620 100%)'
                    : 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(59,130,246,0.03) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderBottom: '1px solid var(--border)',
                  flexShrink: 0,
                  position: 'relative',
                  overflow: 'hidden',
                }}
                aria-label={`${project.name} preview`}
              >
                {/* Grid pattern inside image area */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    textAlign: 'center',
                    color: project.placeholder ? 'var(--text-muted)' : 'var(--accent)',
                  }}
                >
                  {project.placeholder ? (
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ opacity: 0.4 }} aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
                    </svg>
                  ) : (
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  )}
                  <p style={{ fontSize: '0.75rem', marginTop: '8px', opacity: 0.7 }}>
                    {project.placeholder ? 'In Progress' : project.name}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                    {project.name}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {project.description}
                  </p>
                </div>

                {/* Tech stack */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                {/* Feature tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.features.map((f) => (
                    <span
                      key={f}
                      style={{
                        fontSize: '0.72rem',
                        padding: '2px 8px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid var(--border)',
                        borderRadius: '4px',
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', paddingTop: '8px' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`${project.id}-github`}
                    className="btn-secondary"
                    style={{ flex: 1, justifyContent: 'center', fontSize: '0.83rem', padding: '8px 14px' }}
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <GithubIcon />
                    GitHub
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={`${project.id}-live`}
                      className="btn-primary"
                      style={{ flex: 1, justifyContent: 'center', fontSize: '0.83rem', padding: '8px 14px' }}
                      aria-label={`View ${project.name} live demo`}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub CTA */}
        <div
          style={{
            marginTop: '48px',
            textAlign: 'center',
          }}
        >
          <a
            href="https://github.com/HussnainKhattak"
            target="_blank"
            rel="noopener noreferrer"
            id="projects-all-github"
            className="btn-secondary"
          >
            <GithubIcon />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
