import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navigation({ currentPage, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, setAuthModalOpen } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'studio',    label: 'Studio' },
    { id: 'projects',  label: 'Projects' },
    { id: 'community', label: 'Community' },
    { id: 'contact',   label: 'Contact' },
  ];

  const handleNav = (page) => {
    navigate(page);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="nav-inner">
          {/* Wordmark */}
          <button
            className="nav-wordmark"
            onClick={() => handleNav('home')}
            aria-label="Zephyrix Home"
          >
            ZEPHYR<span>IX</span>
          </button>

          {/* Desktop Links */}
          <div className="nav-links" role="menubar">
            {links.map(l => (
              <button
                key={l.id}
                role="menuitem"
                className={`nav-link ${currentPage === l.id ? 'active' : ''}`}
                onClick={() => handleNav(l.id)}
                aria-current={currentPage === l.id ? 'page' : undefined}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="nav-actions">
            <button className="nav-profile-button" onClick={() => setAuthModalOpen(true)}>
              {isAuthenticated ? (
                <>
                  <span className="nav-profile-pill">{user?.name?.split(' ')[0] || 'Profile'}</span>
                  <span className="nav-profile-dot"></span>
                </>
              ) : (
                'Login / Signup'
              )}
            </button>
            <button className="nav-cta" onClick={() => handleNav('contact')}>
              Start a Project
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`nav-mobile-toggle ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="nav-mobile-menu" role="menu">
          <button
            className={`nav-mobile-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNav('home')}
          >
            Home
          </button>
          {links.map(l => (
            <button
              key={l.id}
              role="menuitem"
              className={`nav-mobile-link ${currentPage === l.id ? 'active' : ''}`}
              onClick={() => handleNav(l.id)}
            >
              {l.label}
            </button>
          ))}
          <div className="nav-mobile-cta">
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setAuthModalOpen(true)}>
              {isAuthenticated ? 'Open profile' : 'Login / Signup'}
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }} onClick={() => handleNav('contact')}>
              Start a Project
            </button>
          </div>
        </div>
      )}
    </>
  );
}
