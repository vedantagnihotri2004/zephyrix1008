export default function Footer({ navigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-top">
          {/* Brand */}
          <div>
            <div className="footer-brand-name">ZEPHYR<span>IX</span></div>
            <p className="footer-tagline">
              Engineering tomorrow.<br />
              Built in Agra, India.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="footer-col-title">Navigate</div>
            <div className="footer-links">
              {[
                { id: 'home', label: 'Home' },
                { id: 'studio', label: 'Studio' },
                { id: 'projects', label: 'Projects' },
                { id: 'community', label: 'Community' },
                { id: 'contact', label: 'Contact' },
              ].map(l => (
                <button
                  key={l.id}
                  className="footer-link"
                  onClick={() => navigate(l.id)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <div className="footer-col-title">Connect</div>
            <div className="footer-links">
              <a className="footer-link" href="https://github.com/zephyrix" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="footer-link" href="https://linkedin.com/company/zephyrix" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="footer-link" href="https://instagram.com/zephyrix" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a className="footer-link" href="https://x.com/zephyrix" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
              <a className="footer-link" href="mailto:hello@zephyrix.dev">hello@zephyrix.dev</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-meta">
            © {year} Zephyrix · Agra, India · All rights reserved
          </div>
          <div className="footer-meta">
            Built with precision — Monsoon 2026
          </div>
        </div>
      </div>
    </footer>
  );
}
