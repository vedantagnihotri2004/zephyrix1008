import { useState } from 'react';
import './Projects.css';

const ALL_PROJECTS = [
  {
    num: '01',
    name: 'GauSanskrti',
    category: 'AI',
    year: '2026',
    tech: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    status: 'Live',
    tags: ['AI', 'Web'],
    desc: 'A digital platform preserving and cataloguing indigenous Indian cattle breeds using AI-assisted identification, community documentation, and structured archival of regional breed data.',
    problem: 'Thousands of years of indigenous knowledge about Indian cattle breeds was being lost without systematic digital preservation.',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    num: '02',
    name: 'Bovify',
    category: 'Computer Vision',
    year: '2026',
    tech: ['Python', 'PyTorch', 'OpenCV', 'React Native'],
    status: 'In Development',
    tags: ['AI', 'Mobile'],
    desc: 'A computer vision application for real-time bovine health monitoring and breed identification using on-device machine learning — designed for farmers with limited connectivity.',
    problem: 'Farmers in rural areas need accessible, offline-capable tools for animal health management.',
    github: '#',
    demo: null,
    featured: true,
  },
  {
    num: '03',
    name: 'Smart Attendance',
    category: 'EdTech',
    year: '2026',
    tech: ['React', 'Node.js', 'Python', 'MongoDB'],
    status: 'Live',
    tags: ['Web', 'EdTech'],
    desc: 'A facial-recognition powered automated attendance system designed for academic institutions, with real-time reporting, multi-camera support, and a clear administrative dashboard.',
    problem: 'Manual attendance tracking in institutions wastes time, creates inaccuracies, and produces no actionable analytics.',
    github: '#',
    demo: '#',
    featured: false,
  },
  {
    num: '04',
    name: 'Zephyrix Dashboard',
    category: 'Developer Tool',
    year: '2026',
    tech: ['React', 'Vite', 'Node.js', 'Express'],
    status: 'Open Source',
    tags: ['Web', 'Open Source'],
    desc: 'An internal developer environment and monitoring dashboard built to manage Zephyrix cloud services, projects, and system telemetry.',
    problem: 'Managing multiple services across different environments without a unified view creates operational inefficiency.',
    github: '#',
    demo: '#',
    featured: false,
  },
];

const FILTERS = ['All', 'AI', 'Web', 'Mobile', 'EdTech', 'Open Source'];

export default function Projects({ navigate }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = ALL_PROJECTS.filter(p =>
    activeFilter === 'All' || p.tags.includes(activeFilter)
  );

  return (
    <div className="page projects-page">

      {/* ── HEADER ── */}
      <section className="section projects-header-section">
        <div className="container">
          <div className="section-label">
            <span className="section-label-num">03</span>
            <span className="section-label-text">Engineering Archive</span>
          </div>

          <div className="projects-intro-grid">
            <div>
              <h1 className="t-headline" style={{ marginBottom: 'var(--space-4)' }}>
                Projects
              </h1>
              <p className="t-body-lg" style={{ maxWidth: '400px' }}>
                A working index of what we are building, have built, and are experimenting with. Updated as we ship.
              </p>
            </div>

            {/* Filter bar */}
            <div className="filter-bar" role="group" aria-label="Filter projects">
              {FILTERS.map(f => (
                <button
                  key={f}
                  className={`filter-tag ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                  aria-pressed={activeFilter === f}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="rule" style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}></div>

      {/* ── PROJECT LIST ── */}
      <section className="section-sm">
        <div className="container">
          {filtered.length === 0 ? (
            <p className="t-body" style={{ padding: 'var(--space-10) 0', color: 'var(--text-tertiary)' }}>
              No projects in this category yet.
            </p>
          ) : (
            <div className="projects-full-list">
              {filtered.map((proj) => (
                <article key={proj.num} className={`project-card ${proj.featured ? 'featured' : ''}`}>
                  <div className="project-card-meta">
                    <span className="t-mono" style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>{proj.num} / {proj.year}</span>
                    <span className={`badge ${proj.status === 'Live' ? 'badge-accent' : proj.status === 'Open Source' ? 'badge-dark' : 'badge-stone'}`}>
                      {proj.status === 'Live' && (
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }}></span>
                      )}
                      {proj.status}
                    </span>
                  </div>

                  <div className="project-card-body">
                    <div className="project-card-left">
                      <h2 className="project-card-name">{proj.name}</h2>
                      <p className="t-mono" style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: 'var(--space-3)' }}>
                        {proj.category}
                      </p>
                      <div className="project-card-tags">
                        {proj.tags.map(t => (
                          <span key={t} className="badge badge-stone" style={{ fontSize: '0.68rem' }}>{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="project-card-right">
                      <p className="t-body" style={{ marginBottom: 'var(--space-4)' }}>{proj.desc}</p>

                      <div className="project-problem">
                        <span className="t-label" style={{ fontSize: '0.65rem', display: 'block', marginBottom: '4px' }}>The problem</span>
                        <p className="t-body" style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--text-tertiary)' }}>{proj.problem}</p>
                      </div>

                      <div className="project-card-tech">
                        {proj.tech.map(t => (
                          <span key={t} className="tech-tag">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="project-card-footer">
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer" className="project-link">
                        View on GitHub →
                      </a>
                    )}
                    {proj.demo && (
                      <a href={proj.demo} target="_blank" rel="noopener noreferrer" className="project-link project-link-primary">
                        Live Demo →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── EXPERIMENTAL ── */}
      <section className="section experimental-section" style={{ background: 'var(--ivory-dark)' }}>
        <div className="container">
          <div className="experimental-grid">
            <div>
              <div className="section-label" style={{ marginBottom: 'var(--space-5)' }}>
                <span className="section-label-num">—</span>
                <span className="section-label-text">Experimental</span>
              </div>
              <h2 className="t-title">
                What we are<br />exploring next.
              </h2>
            </div>
            <div>
              <p className="t-body-lg" style={{ marginBottom: 'var(--space-5)' }}>
                Beyond current projects, Zephyrix Labs is where we explore long-term questions about computing. These are research directions, not products.
              </p>
              <div className="experimental-items">
                {[
                  'OS-level abstractions for AI workloads',
                  'Offline-first mobile frameworks for India',
                  'Sanskrit-informed natural language tooling',
                  'Minimal UI system for low-power devices',
                ].map((item, i) => (
                  <div key={i} className="experimental-item">
                    <span className="t-mono" style={{ color: 'var(--accent)', fontSize: '0.65rem' }}>
                      LAB-{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="t-body" style={{ fontSize: '0.9rem' }}>{item}</span>
                    <span className="t-mono" style={{ fontSize: '0.65rem', color: 'var(--stone-light)' }}>Research</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-6)' }}>
          <div>
            <p className="t-mono" style={{ color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>Want to build with us?</p>
            <h2 className="t-title">Have a project idea?</h2>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('contact')}>Start a Project</button>
            <button className="btn btn-secondary" onClick={() => navigate('community')}>Contribute →</button>
          </div>
        </div>
      </section>

    </div>
  );
}
