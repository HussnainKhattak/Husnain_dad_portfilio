export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer
      style={{
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
        padding: '56px 0 36px',
      }}
    >
      <div className="section-container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '36px',
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              Husnain Dad<span style={{ color: 'var(--accent)' }}>.</span>
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Full Stack Web Developer
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}
            aria-label="Footer navigation"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="footer-nav-link"
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/HussnainKhattak"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-nav-link"
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
            >
              GitHub
            </a>
            <a
              href="mailto:khattakhusnains@gmail.com"
              className="footer-nav-link"
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
            >
              Email
            </a>
          </nav>
        </div>

        <div className="divider" style={{ marginBottom: '28px' }} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            &copy; {currentYear} Husnain Dad. All rights reserved.
          </div>
          <div>
            Built with Next.js, TypeScript &amp; Vanilla CSS Design System
          </div>
        </div>
      </div>

      <style>{`
        .footer-nav-link:hover {
          color: var(--text-primary) !important;
        }
      `}</style>
    </footer>
  );
}
